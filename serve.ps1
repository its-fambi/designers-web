$root = 'C:\Users\susan\designers-web'
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://127.0.0.1:8000/')
$listener.Start()
Write-Host 'Serving at http://127.0.0.1:8000/'

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $requestPath = $context.Request.Url.AbsolutePath
    $localPath = $requestPath.TrimStart('/')
    if ([string]::IsNullOrWhiteSpace($localPath)) { $localPath = 'index.html' }
    $fullPath = Join-Path $root $localPath

    if (-not (Test-Path $fullPath)) {
        $fullPath = Join-Path $root 'index.html'
    }

    try {
        $buffer = [System.IO.File]::ReadAllBytes($fullPath)
        $extension = [System.IO.Path]::GetExtension($fullPath)
        $contentType = 'text/html'
        switch ($extension) {
            '.css' { $contentType = 'text/css' }
            '.js' { $contentType = 'application/javascript' }
            '.png' { $contentType = 'image/png' }
            '.jpg' { $contentType = 'image/jpeg' }
            '.svg' { $contentType = 'image/svg+xml' }
        }

        $response = $context.Response
        $response.ContentType = $contentType
        $response.ContentLength64 = $buffer.Length
        $response.OutputStream.Write($buffer, 0, $buffer.Length)
        $response.OutputStream.Close()
    }
    catch {
        $response = $context.Response
        $response.StatusCode = 404
        $response.OutputStream.Write([Text.Encoding]::UTF8.GetBytes('Not Found'), 0, 100)
        $response.OutputStream.Close()
    }
}
