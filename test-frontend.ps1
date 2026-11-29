$wc = New-Object Net.WebClient
$response = $wc.DownloadString('http://localhost:5173')
Write-Output $response