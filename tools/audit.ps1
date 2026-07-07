# =============================================
# DIMESA IT Portal - Project Audit
# =============================================

$Output = "project-audit.txt"

if (Test-Path $Output) {
    Remove-Item $Output
}

$Report = @()

$Report += "============================================="
$Report += "DIMESA IT Portal - Project Audit"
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
Write-Host "     DIMESA IT Portal - Project Audit"
Write-Host "============================================="
Write-Host ""
Write-Host "Reporte generado:"
Write-Host $Output
Write-Host ""