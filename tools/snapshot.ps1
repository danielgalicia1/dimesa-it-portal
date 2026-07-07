# =============================================
# DIMESA IT Portal - Project Snapshot
# =============================================

$SnapshotFolder = "snapshots"

if (!(Test-Path $SnapshotFolder)) {
    New-Item -ItemType Directory -Path $SnapshotFolder | Out-Null
}

$Date = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"
$Output = "$SnapshotFolder\$Date`_snapshot.txt"

$Report = @()

$Report += "============================================="
$Report += "DIMESA IT Portal - Project Snapshot"
$Report += "Fecha: $(Get-Date)"
$Report += "============================================="
$Report += ""

$Report += "========== GIT STATUS =========="
$Report += (git status)

$Report += ""
$Report += "========== GIT BRANCH =========="
$Report += (git branch)

$Report += ""
$Report += "========== ULTIMOS COMMITS =========="
$Report += (git log --oneline -10)

$Report += ""
$Report += "========== ESTRUCTURA DEL PROYECTO =========="
$Report += (tree /F /A)

$Report | Set-Content -Path $Output -Encoding UTF8

Write-Host ""
Write-Host "============================================="
Write-Host "     DIMESA IT Portal - Project Snapshot"
Write-Host "============================================="
Write-Host ""
Write-Host "Snapshot generado:"
Write-Host $Output
Write-Host ""