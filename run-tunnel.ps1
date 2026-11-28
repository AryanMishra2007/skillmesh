$root = $PSScriptRoot
if (-not $root) { $root = Get-Location }

# Start local server job
$serverJob = Start-Job -ScriptBlock {
    param($dir)
    Set-Location $dir
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$dir\server.ps1"
} -ArgumentList $root

Start-Sleep -Seconds 2

# Verify local server is reachable
try {
    $check = Invoke-WebRequest -Uri "http://localhost:8080" -UseBasicParsing -TimeoutSec 3
    Write-Host "Server status: $($check.StatusCode)"
} catch {
    Write-Host "Server starting: $_"
}

# Start Cloudflare Tunnel with host header override
& "$root\cloudflared.exe" tunnel --url http://localhost:8080 --http-host-header localhost 2>&1
