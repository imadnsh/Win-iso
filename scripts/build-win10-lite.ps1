[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$SourceIsoPath,
    [Parameter(Mandatory = $false)][string]$OutputIso = "$PSScriptRoot\out\NasmeOS-Lite.iso",
    [Parameter(Mandatory = $false)][string]$WorkDir = "$PSScriptRoot\work",
    [Parameter(Mandatory = $false)][int]$ImageIndex = 0,
    [Parameter(Mandatory = $false)][string]$EditionHint = "Windows 10 IoT Enterprise LTSC"
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function Invoke-DismChecked {
    param([string[]]$Arguments, [string]$Label)
    Write-Host "== $Label ==" -ForegroundColor Cyan
    & dism.exe @Arguments
    if ($LASTEXITCODE -ne 0) { throw "DISM failed ($LASTEXITCODE): $Label" }
}
function Invoke-OsCdImgChecked {
    param([string[]]$Arguments)
    Write-Host "== Creating bootable ISO with oscdimg ==" -ForegroundColor Cyan
    & oscdimg.exe @Arguments
    if ($LASTEXITCODE -ne 0) { throw "oscdimg failed with exit code $LASTEXITCODE" }
}

if (-not (Test-Path -LiteralPath $SourceIsoPath -PathType Leaf)) { throw "Source ISO not found: $SourceIsoPath" }
if (-not (Get-Command oscdimg.exe -ErrorAction SilentlyContinue)) { throw "oscdimg.exe not found. Install Windows ADK Deployment Tools." }
$SourceIsoPath = (Resolve-Path -LiteralPath $SourceIsoPath).Path
$workRoot = [IO.Path]::GetFullPath($WorkDir)
$isoRoot = Join-Path $workRoot 'iso-root'
$mountDir = Join-Path $workRoot 'mount'
$workWim = Join-Path $workRoot 'install.wim'
$outDir = Split-Path -Parent ([IO.Path]::GetFullPath($OutputIso))
New-Item -ItemType Directory -Force -Path $workRoot,$isoRoot,$mountDir,$outDir | Out-Null

$mounted = $false
$imageMounted = $false
$committed = $false
try {
    Write-Host "Mounting source ISO: $SourceIsoPath" -ForegroundColor Cyan
    $disk = Mount-DiskImage -ImagePath $SourceIsoPath -PassThru
    $mounted = $true
    $volume = $disk | Get-Volume
    $drive = "$($volume.DriveLetter):"
    if (-not $volume.DriveLetter) { throw "Mounted ISO has no drive letter." }
    robocopy "$drive\" $isoRoot /E /COPY:DAT /DCOPY:DAT /R:2 /W:2 /NFL /NDL /NJH /NJS /NC /NS /NP
    if ($LASTEXITCODE -ge 8) { throw "Robocopy failed with exit code $LASTEXITCODE" }
    Dismount-DiskImage -ImagePath $SourceIsoPath | Out-Null
    $mounted = $false

    $sources = Join-Path $isoRoot 'sources'
    $installWim = Join-Path $sources 'install.wim'
    $installEsd = Join-Path $sources 'install.esd'
    $installFile = if (Test-Path $installWim) { $installWim } elseif (Test-Path $installEsd) { $installEsd } else { throw "ISO lacks sources\install.wim or install.esd" }
    $images = @(Get-WindowsImage -ImagePath $installFile)
    if ($ImageIndex -le 0) {
        $matches = @($images | Where-Object { $_.ImageName -like "*$EditionHint*" -or $_.EditionId -like "*$EditionHint*" })
        if ($matches.Count -eq 1) { $ImageIndex = [int]$matches[0].ImageIndex }
        elseif ($matches.Count -gt 1) {
            $matches | Format-Table ImageIndex,ImageName,EditionId | Out-Host
            throw "Multiple image indexes matched. Set ImageIndex explicitly."
        } else {
            $images | Format-Table ImageIndex,ImageName,EditionId | Out-Host
            throw "No source image matched '$EditionHint'. Use ImageIndex input or supply matching ISO."
        }
    }
    $selected = $images | Where-Object ImageIndex -eq $ImageIndex | Select-Object -First 1
    if (-not $selected) { throw "ImageIndex $ImageIndex does not exist in source ISO." }
    Write-Host "Selected source image $ImageIndex : $($selected.ImageName)" -ForegroundColor Green

    if (Test-Path $workWim) { Remove-Item $workWim -Force }
    Invoke-DismChecked @('/Export-Image',"/SourceImageFile:$installFile","/SourceIndex:$ImageIndex","/DestinationImageFile:$workWim",'/Compress:max','/CheckIntegrity') 'Export selected Windows image'
    Remove-Item $installFile -Force
    Move-Item $workWim $installWim -Force

    Invoke-DismChecked @('/Mount-Image',"/ImageFile:$installWim",'/Index:1',"/MountDir:$mountDir") 'Mount offline Windows image'
    $imageMounted = $true

    Write-Host "Removing selected non-essential consumer Appx provisioned packages (Defender/servicing are kept)." -ForegroundColor Cyan
    $patterns = @('*XboxApp*','*XboxGamingOverlay*','*XboxSpeechToTextOverlay*','*BingNews*','*BingWeather*','*MicrosoftSolitaireCollection*','*MixedReality*','*3DViewer*','*Getstarted*','*WindowsFeedbackHub*','*People*')
    $provisioned = @(Get-AppxProvisionedPackage -Path $mountDir)
    foreach ($pkg in $provisioned) {
        if ($patterns | Where-Object { $pkg.PackageName -like $_ -or $pkg.DisplayName -like $_ } | Select-Object -First 1) {
            Write-Host "Removing Appx: $($pkg.DisplayName)"
            Remove-AppxProvisionedPackage -Path $mountDir -PackageName $pkg.PackageName -ErrorAction Continue | Out-Null
        }
    }

    $regHive = Join-Path $mountDir 'Windows\System32\config\SOFTWARE'
    & reg.exe load HKLM\NWLITE_SOFTWARE $regHive
    if ($LASTEXITCODE -ne 0) { throw "Could not load offline SOFTWARE registry hive." }
    try {
        & reg.exe add 'HKLM\NWLITE_SOFTWARE\Policies\Microsoft\Windows\DataCollection' /v AllowTelemetry /t REG_DWORD /d 1 /f | Out-Null
        & reg.exe add 'HKLM\NWLITE_SOFTWARE\Policies\Microsoft\Windows\CloudContent' /v DisableWindowsConsumerFeatures /t REG_DWORD /d 1 /f | Out-Null
        & reg.exe add 'HKLM\NWLITE_SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System' /v EnableLUA /t REG_DWORD /d 1 /f | Out-Null
    } finally {
        & reg.exe unload HKLM\NWLITE_SOFTWARE | Out-Null
    }

    Invoke-DismChecked @('/Unmount-Image',"/MountDir:$mountDir",'/Commit','/CheckIntegrity') 'Commit offline Windows image'
    $imageMounted = $false
    $committed = $true

    if (Test-Path $installEsd) { Remove-Item $installEsd -Force }
    if (Test-Path $installWim) {
        # The source ISO can contain other editions; keep install.wim as the selected image only.
        Write-Host "The installation media now contains the selected image only." -ForegroundColor Green
    }

    $biosBoot = Join-Path $isoRoot 'boot\etfsboot.com'
    $uefiBoot = Join-Path $isoRoot 'efi\microsoft\boot\efisys.bin'
    if (-not (Test-Path $biosBoot)) { throw "BIOS boot image etfsboot.com is missing from source media." }
    if (-not (Test-Path $uefiBoot)) { throw "UEFI boot image efisys.bin is missing from source media." }
    $outputFull = [IO.Path]::GetFullPath($OutputIso)
    $bootData = "-bootdata:2#p0,e,b$biosBoot#pEF,e,b$uefiBoot"
    Invoke-OsCdImgChecked @('-m','-o','-u2','-udfver102',$bootData,"-lNASMEOSLITE",$isoRoot,$outputFull)
    if (-not (Test-Path $outputFull) -or (Get-Item $outputFull).Length -lt 100MB) { throw "Output ISO missing or unexpectedly small." }
    $hash = Get-FileHash $outputFull -Algorithm SHA256
    Write-Host "SUCCESS: $outputFull" -ForegroundColor Green
    Write-Host "SHA256: $($hash.Hash)" -ForegroundColor Green
} finally {
    if ($imageMounted) {
        try { Dismount-WindowsImage -Path $mountDir -Discard -ErrorAction Continue | Out-Null } catch {}
    }
    if ($mounted) {
        try { Dismount-DiskImage -ImagePath $SourceIsoPath -ErrorAction Continue | Out-Null } catch {}
    }
}
