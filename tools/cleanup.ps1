# =============================================
# DIMESA IT Portal - Cleanup Report
# =============================================

$Output = "cleanup-report.txt"

if (Test-Path $Output) {
    Remove-Item $Output
}

$Report = @()

$Report += "============================================="
$Report += "DIMESA IT Portal - Cleanup Report"
$Report += "Fecha: $(Get-Date)"
$Report += "============================================="
$Report += ""

$Report += "========== DIRECTORIOS VACÍOS =========="
$EmptyFolders = Get-ChildItem -Directory -Recurse | Where-Object {
    @(Get-ChildItem $_.FullName -Force).Count -eq 0
}

if ($EmptyFolders.Count -eq 0) {
    $Report += "Ninguno."
} else {
    $Report += $EmptyFolders.FullName
}

$Report += ""
$Report += "========== ARCHIVOS TEMPORALES =========="
$TempFiles = Get-ChildItem -Recurse -File -Include *.tmp,*.bak,*.old,*.orig

if ($TempFiles.Count -eq 0) {
    $Report += "Ninguno."
} else {
    $Report += $TempFiles.FullName
}

$Report += ""
$Report += "========== ARCHIVOS DUPLICADOS POR NOMBRE =========="

$Duplicates = Get-ChildItem -Recurse -File |
Group-Object Name |
Where-Object { $_.Count -gt 1 }

if ($Duplicates.Count -eq 0) {
    $Report += "Ninguno."
} else {
    foreach ($Group in $Duplicates) {
        $Report += ""
        $Report += $Group.Name
        $Report += $Group.Group.FullName
    }
}

$Report | Set-Content -Path $Output -Encoding UTF8

Write-Host ""
Write-Host "============================================="
Write-Host "     DIMESA IT Portal - Cleanup Report"
Write-Host "============================================="
Write-Host ""
Write-Host "Reporte generado:"
Write-Host $Output
Write-Host ""