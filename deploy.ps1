npm run build
if ($LASTEXITCODE -ne 0) { Write-Host "Build failed, stopping."; exit 1 }
robocopy out ..\libraserverdotsite\packcreator /MIR