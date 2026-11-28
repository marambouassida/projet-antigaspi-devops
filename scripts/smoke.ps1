param(
  [Parameter(Mandatory=$true)][string]$FrontUrl,
  [Parameter(Mandatory=$true)][string]$ApiUrl,
  [string]$OutDir = "reports\smoke",
  [ValidateSet("quick","full")][string]$Level = "quick"
)
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$report = Join-Path $OutDir "smoke-report.txt"
"" | Out-File -FilePath $report -Encoding ascii
$script:failed = 0
$script:total = 0

function Check($name, $url, $expect) {
  $script:total++
  $ok = $false; $code = 0
  for ($i = 0; $i -lt 30 -and -not $ok; $i++) {
    try {
      $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 5
      $code = [int]$r.StatusCode
      if ($code -eq 200 -and $r.Content.Contains($expect)) { $ok = $true }
    } catch { $code = 0 }
    if (-not $ok) { Start-Sleep -Seconds 3 }
  }
  if ($ok) { $line = "PASSED  $name [$url]" }
  else     { $line = "FAILED  $name [$url] -> HTTP $code (attendu: $expect)"; $script:failed++ }
  Write-Output $line
  Add-Content -Path $report -Value $line
}

Check "Backend health"          "$ApiUrl/api/health"   '"status":"ok"'
Check "Frontend page d'accueil" "$FrontUrl/"           'id="root"'
Check "Proxy nginx vers API"    "$FrontUrl/api/health" '"status":"ok"'

if ($Level -eq "full") {
  Check "API restaurants (DB)"  "$ApiUrl/api/restaurants" 'Boulangerie El Medina'
  Check "API paniers (DB)"      "$ApiUrl/api/paniers"     'Panier pain du soir'
}

$summary = "---- {0}/{1} checks OK ----" -f ($script:total - $script:failed), $script:total
Write-Output $summary
Add-Content -Path $report -Value $summary
if ($script:failed -gt 0) { Add-Content -Path $report -Value "RESULT: FAILED"; Write-Output "RESULT: FAILED"; exit 1 }
Add-Content -Path $report -Value "RESULT: PASSED"; Write-Output "RESULT: PASSED"
exit 0
