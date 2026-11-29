$wc = New-Object Net.WebClient
$response = $wc.DownloadString('http://192.168.1.12:5173')
Write-Output $response