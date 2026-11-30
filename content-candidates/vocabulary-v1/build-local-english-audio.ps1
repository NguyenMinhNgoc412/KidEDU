$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech
$catalog = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'catalog.json') -Raw -Encoding utf8 |
    ConvertFrom-Json
$topic = $catalog.topics | Where-Object id -eq 'topic-32'
$media = Join-Path $PSScriptRoot '../../assets/vocabulary-fixtures/catalog'
$voice = [System.Speech.Synthesis.SpeechSynthesizer]::new()
$format = [System.Speech.AudioFormat.SpeechAudioFormatInfo]::new(
    22050, [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen,
    [System.Speech.AudioFormat.AudioChannel]::Mono)
try {
    $voice.SelectVoice('Microsoft Zira Desktop')
    $voice.Rate = -2
    foreach ($entry in $topic.entries) {
        $suffix = " ($($entry.spokenText))"
        if ($entry.id -notmatch '^topic-32-\d{2}$' -or -not $entry.label.EndsWith($suffix)) {
            throw "Unexpected English vocabulary entry: $($entry.id)"
        }
        $word = $entry.label.Substring(0, $entry.label.Length - $suffix.Length)
        $path = Join-Path $media "$($entry.id).wav"
        $voice.SetOutputToWaveFile($path, $format)
        $voice.Speak($word)
        $voice.SetOutputToNull()
    }
} finally {
    $voice.Dispose()
}
