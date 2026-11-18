$ErrorActionPreference = "Stop"
$root = "C:\Users\jonat\AppData\Local\Temp\claude\6c094cd7021755d0\9cb4c275-b2aa-485f-bf7e-d53e89ed385f\scratchpad\fe"
$raw = Join-Path $root "raw"
New-Item -ItemType Directory -Force -Path $raw | Out-Null

$all = @()
$url = "https://www.futureecologies.net/listen?format=json"
$page = 0
while ($url) {
    $page++
    Write-Output "fetching page $page : $url"
    $resp = Invoke-WebRequest -Uri $url -UseBasicParsing
    $j = [System.Text.Encoding]::UTF8.GetString($resp.RawContentStream.ToArray()) | ConvertFrom-Json
    foreach ($it in $j.items) { $all += $it }
    if ($j.pagination.nextPage) {
        $url = "https://www.futureecologies.net" + $j.pagination.nextPageUrl + "&format=json"
    } else { $url = $null }
    Start-Sleep -Milliseconds 400
}
Write-Output ("TOTAL ITEMS: " + $all.Count)

$manifest = @()
foreach ($it in $all) {
    $slug = $it.urlId
    $file = Join-Path $raw ($slug + ".html")
    Set-Content -Path $file -Value $it.body -Encoding UTF8
    $d = [DateTimeOffset]::FromUnixTimeMilliseconds($it.publishOn).ToString("yyyy-MM-dd")
    $manifest += [PSCustomObject]@{
        slug      = $slug
        title     = $it.title
        url       = "https://www.futureecologies.net" + $it.fullUrl
        published = $d
        tags      = ($it.tags -join "; ")
        bodyChars = $it.body.Length
        excerpt   = ($it.excerpt -replace '<[^>]+>', '' -replace '\s+', ' ').Trim()
    }
}
$manifest | ConvertTo-Json -Depth 4 | Set-Content (Join-Path $root "manifest.json") -Encoding UTF8
Write-Output ("manifest written: " + $manifest.Count)
