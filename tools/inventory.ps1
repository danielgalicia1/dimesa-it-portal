# =============================================
# DIMESA IT Portal - Project Inventory
# =============================================

$Output = "project-inventory.txt"

if (Test-Path $Output) {
    Remove-Item $Output
}

$Report = New-Object System.Collections.Generic.List[string]

function AddSection {
    param(
        [string]$Title,
        [string]$Path
    )

    $Report.Add("")
    $Report.Add("==================================================")
    $Report.Add($Title)
    $Report.Add("==================================================")

    if (!(Test-Path $Path)) {
        $Report.Add("No existe.")
        return
    }

    $Files = Get-ChildItem -Path $Path -Recurse -File | Sort-Object FullName

    if ($Files.Count -eq 0) {
        $Report.Add("Sin archivos.")
        return
    }

    foreach ($File in $Files) {
        $RelativePath = Resolve-Path -Relative $File.FullName
        $Report.Add($RelativePath)
    }

    $Report.Add("")
    $Report.Add("Total de archivos: $($Files.Count)")
}

$Report.Add("=============================================")
$Report.Add("DIMESA IT Portal - Project Inventory")
$Report.Add("Fecha: $(Get-Date)")
$Report.Add("=============================================")

AddSection "APP" "portal/app"
AddSection "COMPONENTS" "portal/components"
AddSection "FEATURES" "portal/features"
AddSection "LIB" "portal/lib"
AddSection "CONFIG" "portal/config"
AddSection "CONSTANTS" "portal/constants"
AddSection "PUBLIC" "portal/public"
AddSection "DOCUMENTACION" "docs"

$Report | Set-Content -Path $Output -Encoding UTF8

Write-Host ""
Write-Host "============================================="
Write-Host "DIMESA IT Portal - Project Inventory"
Write-Host "============================================="
Write-Host ""
Write-Host "Inventario generado:"
Write-Host $Output
Write-Host ""