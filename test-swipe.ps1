$wc = New-Object Net.WebClient
$wc.Headers['Content-Type'] = 'application/json'
$response = $wc.UploadString('http://localhost:3001/api/swipe', 'POST', '{"profileId": 2, "action": "like"}')
Write-Output $response