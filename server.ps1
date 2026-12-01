# APC Sokoto State Situation Room — Built-in Localhost Server
# Uses raw System.Net.Sockets.TcpListener (no admin rights, no URL ACL, works on all Windows versions)
# Defaults to port 8090 so ADC Kebbi (8080) and APC Sokoto (8090) can run simultaneously!

$port = 8090
$ip = [System.Net.IPAddress]::Loopback

$listener = $null
while ($port -le 8105) {
    try {
        $listener = [System.Net.Sockets.TcpListener]::new($ip, $port)
        $listener.Start()
        break
    } catch {
        $port++
    }
}

if (-not $listener) {
    Write-Host "ERROR: Could not bind to any port between 8090 and 8105." -ForegroundColor Red
    exit 1
}

$url = "http://localhost:$port/"
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  APC SOKOTO STATE SITUATION ROOM — LOCALHOST SERVER" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "Serving files from: $PSScriptRoot" -ForegroundColor White
Write-Host "Server running at : $url" -ForegroundColor Green
Write-Host "Opening your browser now..." -ForegroundColor Yellow
Write-Host "Press Ctrl+C in this window anytime to stop the server." -ForegroundColor Gray
Write-Host "----------------------------------------------------------" -ForegroundColor DarkGray

try {
    Start-Process $url -ErrorAction SilentlyContinue
} catch {}

$buffer = New-Object byte[] 8192

while ($true) {
    try {
        $client = $listener.AcceptTcpClient()
        $stream = $client.GetStream()
        $bytesRead = $stream.Read($buffer, 0, $buffer.Length)
        if ($bytesRead -le 0) {
            $client.Close()
            continue
        }
        $requestText = [System.Text.Encoding]::UTF8.GetString($buffer, 0, $bytesRead)

        $firstLine = $requestText.Split("`n")[0].Trim()
        $parts = $firstLine.Split(" ")
        $rawPath = if ($parts.Length -gt 1) { $parts[1] } else { "/" }

        $localPath = $rawPath.Split("?")[0].TrimStart('/')
        if ([string]::IsNullOrWhiteSpace($localPath) -or $localPath -eq "/") {
            $localPath = "index.html"
        }

        $filePath = Join-Path $PSScriptRoot $localPath

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = switch ($ext) {
                ".html" { "text/html; charset=utf-8" }
                ".css"  { "text/css; charset=utf-8" }
                ".js"   { "application/javascript; charset=utf-8" }
                ".json" { "application/json; charset=utf-8" }
                ".png"  { "image/png" }
                ".jpg"  { "image/jpeg" }
                ".svg"  { "image/svg+xml" }
                default { "application/octet-stream" }
            }
            $fileBytes = [System.IO.File]::ReadAllBytes($filePath)
            $header = "HTTP/1.1 200 OK`r`nContent-Type: $mime`r`nContent-Length: $($fileBytes.Length)`r`nConnection: close`r`nCache-Control: no-cache, no-store, must-revalidate`r`n`r`n"
            $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)

            $stream.Write($headerBytes, 0, $headerBytes.Length)
            $stream.Write($fileBytes, 0, $fileBytes.Length)
            Write-Host "[200 OK] $localPath ($mime)" -ForegroundColor DarkCyan
        } else {
            $body = "<html><body><h1>404 Not Found</h1><p>$localPath not found</p></body></html>"
            $bodyBytes = [System.Text.Encoding]::UTF8.GetBytes($body)
            $header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/html`r`nContent-Length: $($bodyBytes.Length)`r`nConnection: close`r`n`r`n"
            $headerBytes = [System.Text.Encoding]::UTF8.GetBytes($header)
            $stream.Write($headerBytes, 0, $headerBytes.Length)
            $stream.Write($bodyBytes, 0, $bodyBytes.Length)
            Write-Host "[404 Not Found] $localPath" -ForegroundColor Red
        }

        $stream.Flush()
        $client.Close()
    } catch {
        # Continue
    }
}
