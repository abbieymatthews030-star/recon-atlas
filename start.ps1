Set-Location $PSScriptRoot
Write-Host "RECON ATLAS  http://127.0.0.1:8765/"
Start-Process "http://127.0.0.1:8765/"
python -m http.server 8765 --bind 127.0.0.1
