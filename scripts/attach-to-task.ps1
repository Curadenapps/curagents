<#
.SYNOPSIS
  Attach files (screenshots, PDFs) to an Asana task, and optionally push it to Jira
  with the files on it. No browser, no DOM: Asana and Jira REST APIs only.

.DESCRIPTION
  Main route (Asana first):
    1. Uploads each file to the Asana task.
    2. With -MoveToDev, moves the task into BOB App "In Development". The Asana rule
       "BOB App Development Task Trigger" then creates the Jira issue and copies the
       files across ("Attach files from the Asana task" is ticked).
  Files must be on the task BEFORE the move. Never move a task out and back in to
  re-trigger the rule: that creates a duplicate Jira issue.

  Fallback (-JiraKey, for tasks already pushed):
    Uploads the files straight onto the Jira issue and posts an Asana comment with
    the Jira attachment links. Needs JIRA_API_TOKEN and JIRA_EMAIL.

  Tokens are read from Windows user environment variables and never printed:
    ASANA_PAT        Asana personal access token
    JIRA_API_TOKEN   Atlassian API token (fallback only)
    JIRA_EMAIL       Atlassian login email (fallback only)

.EXAMPLE
  .\scripts\attach-to-task.ps1 -TaskId 1221060674568427 -Files .\a.png, .\b.png
.EXAMPLE
  .\scripts\attach-to-task.ps1 -TaskId 1221060674568427 -Files .\a.png -MoveToDev
.EXAMPLE
  .\scripts\attach-to-task.ps1 -TaskId 1221060674568427 -Files .\a.png -JiraKey BA-348
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory)] [string]   $TaskId,
  [Parameter(Mandatory)] [string[]] $Files,
  [switch] $MoveToDev,
  [string] $JiraKey,
  [string] $JiraSite = 'https://curaden-apps.atlassian.net',
  [string] $DevSectionId = '1213787653843309'   # BOB App > In Development
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Net.Http
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

function Get-Secret([string]$name) {
  $v = [Environment]::GetEnvironmentVariable($name, 'Process')
  if (-not $v) { $v = [Environment]::GetEnvironmentVariable($name, 'User') }
  return $v
}

function Get-MimeType([string]$path) {
  switch ([IO.Path]::GetExtension($path).ToLower()) {
    '.png'  { 'image/png' }
    '.jpg'  { 'image/jpeg' }
    '.jpeg' { 'image/jpeg' }
    '.gif'  { 'image/gif' }
    '.webp' { 'image/webp' }
    '.pdf'  { 'application/pdf' }
    '.mp4'  { 'video/mp4' }
    '.mov'  { 'video/quicktime' }
    default { 'application/octet-stream' }
  }
}

function Send-Multipart {
  param([string]$Url, [hashtable]$Headers, [hashtable]$Fields, [string]$FileField, [string]$Path)
  $client = New-Object System.Net.Http.HttpClient
  try {
    foreach ($k in $Headers.Keys) { [void]$client.DefaultRequestHeaders.TryAddWithoutValidation($k, $Headers[$k]) }
    $form = New-Object System.Net.Http.MultipartFormDataContent
    foreach ($k in $Fields.Keys) { $form.Add((New-Object System.Net.Http.StringContent($Fields[$k])), $k) }
    $bytes = [IO.File]::ReadAllBytes($Path)
    $fc = New-Object System.Net.Http.ByteArrayContent(,$bytes)
    $fc.Headers.ContentType = [System.Net.Http.Headers.MediaTypeHeaderValue]::Parse((Get-MimeType $Path))
    $form.Add($fc, $FileField, [IO.Path]::GetFileName($Path))
    $resp = $client.PostAsync($Url, $form).Result
    $body = $resp.Content.ReadAsStringAsync().Result
    if (-not $resp.IsSuccessStatusCode) { throw "Upload failed ($([int]$resp.StatusCode)): $body" }
    return ($body | ConvertFrom-Json)
  } finally { $client.Dispose() }
}

# --- checks ---------------------------------------------------------------
$asanaPat = Get-Secret 'ASANA_PAT'
if (-not $asanaPat) { throw 'ASANA_PAT is not set. See the header of this script.' }
$resolved = foreach ($f in $Files) {
  $p = (Resolve-Path -LiteralPath $f).Path
  if ((Get-Item -LiteralPath $p).Length -gt 100MB) { throw "Too big for Asana (100 MB max): $p" }
  $p
}
if ($MoveToDev -and $JiraKey) { throw 'Use -MoveToDev OR -JiraKey, not both.' }

$asanaHeaders = @{ Authorization = "Bearer $asanaPat" }
$api = 'https://app.asana.com/api/1.0'

$task = (Invoke-RestMethod -Uri "$api/tasks/${TaskId}?opt_fields=name,permalink_url,memberships.section.name" -Headers $asanaHeaders).data
Write-Host "Task: $($task.name)"

# --- Jira fallback ---------------------------------------------------------
if ($JiraKey) {
  $jiraToken = Get-Secret 'JIRA_API_TOKEN'; $jiraEmail = Get-Secret 'JIRA_EMAIL'
  if (-not $jiraToken -or -not $jiraEmail) { throw 'JIRA_API_TOKEN and JIRA_EMAIL must be set for -JiraKey.' }
  $basic = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes("${jiraEmail}:${jiraToken}"))
  $jh = @{ Authorization = "Basic $basic"; 'X-Atlassian-Token' = 'no-check' }
  $links = @()
  foreach ($p in $resolved) {
    $res = Send-Multipart -Url "$JiraSite/rest/api/3/issue/$JiraKey/attachments" -Headers $jh -Fields @{} -FileField 'file' -Path $p
    foreach ($a in @($res)) {
      $url = "$JiraSite/secure/attachment/$($a.id)/$([Uri]::EscapeDataString($a.filename))"
      $links += "<li><a href=`"$url`">$([Net.WebUtility]::HtmlEncode($a.filename))</a></li>"
      Write-Host "  Jira ${JiraKey}: $($a.filename)"
    }
  }
  $html = "<body>Screenshots are on $JiraKey in Jira:<ul>$($links -join '')</ul></body>"
  $payload = @{ data = @{ html_text = $html } } | ConvertTo-Json -Depth 5
  Invoke-RestMethod -Method Post -Uri "$api/tasks/$TaskId/stories" -Headers $asanaHeaders -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($payload)) | Out-Null
  Write-Host "Done: $($resolved.Count) file(s) on $JiraKey, links commented on the Asana task."
  return
}

# --- Asana route ------------------------------------------------------------
foreach ($p in $resolved) {
  $res = Send-Multipart -Url "$api/attachments" -Headers $asanaHeaders -Fields @{ parent = $TaskId } -FileField 'file' -Path $p
  Write-Host "  Asana: $($res.data.name)"
}

if ($MoveToDev) {
  $inDev = @($task.memberships | Where-Object { $_.section.gid -eq $DevSectionId -or $_.section.name -eq 'In Development' })
  if ($inDev.Count) {
    Write-Warning 'Task is already in In Development. Not moving it again (that would make a duplicate Jira issue). Use -JiraKey to put the files on the existing issue.'
  } else {
    $body = @{ data = @{ task = $TaskId } } | ConvertTo-Json
    Invoke-RestMethod -Method Post -Uri "$api/sections/$DevSectionId/addTask" -Headers $asanaHeaders -ContentType 'application/json' -Body $body | Out-Null
    Write-Host 'Moved to In Development: the Asana rule now creates the Jira issue with these files.'
  }
}
Write-Host "Done: $($resolved.Count) file(s) on $($task.permalink_url)"
