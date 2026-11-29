$wc = New-Object Net.WebClient
$response = $wc.DownloadString('http://localhost:3001/api/feed')
Write-Output $response