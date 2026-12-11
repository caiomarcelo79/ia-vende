<#
.SYNOPSIS
    Gera uma previa de site a partir de um dos moldes por nicho do projeto ia-vende-site.

.DESCRIPTION
    Le o molde em ..\templates\<Nicho>, substitui os dados de exemplo pelos dados
    do cliente informados em um JSON, remove o README.md do pacote, valida o
    resultado e monta <Slug>.zip com index.html na raiz.

.PARAMETER Nicho
    barbearia-premium, pequeno-comercio ou alto-ticket.

.PARAMETER Slug
    Identificador do cliente (minusculas, numeros e hifen). Usado no diretorio e no .zip.

.PARAMETER ConfigPath
    Caminho do JSON UTF-8 com os dados do cliente.

.PARAMETER OutputDir
    Opcional. Diretorio de saida. Padrao: ..\demos relativo a este script.

.PARAMETER SkipZip
    Opcional. Nao gera o arquivo <Slug>.zip.

.PARAMETER Force
    Opcional. Sobrescreve o diretorio/zip de destino se ja existirem.

.EXAMPLE
    powershell -ExecutionPolicy Bypass -File .\gerar_previa.ps1 -Nicho barbearia-premium -Slug cliente-teste -ConfigPath .\exemplo_config.json
#>
param(
    [Parameter(Mandatory = $true)]
    [string]$Nicho,

    [Parameter(Mandatory = $true)]
    [string]$Slug,

    [Parameter(Mandatory = $true)]
    [string]$ConfigPath,

    [string]$OutputDir = '',

    [switch]$SkipZip,

    [switch]$Force
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# Literais acentuados montados por codigo para manter o script 100% ASCII
# e dispensar BOM no Windows PowerShell 5.1.
$DASH = [string][char]0x2014
$BULL = [string][char]0x2022
$A_GRAVE = [string][char]0x00E0
$E_ACUTE = [string][char]0x00E9
$I_ACUTE = [string][char]0x00ED
$O_TILDE = [string][char]0x00F5
$C_CEDIL = [string][char]0x00E7

function Fail {
    param([string]$Message)
    Write-Error ("[ERRO] " + $Message)
    exit 1
}

function Get-Opt {
    param($Object, [string]$Name)
    $prop = $Object.PSObject.Properties[$Name]
    if ($null -eq $prop) { return $null }
    return $prop.Value
}

function Get-Required {
    param($Object, [string]$Name)
    $value = Get-Opt $Object $Name
    if ($null -eq $value -or ([string]$value).Trim() -eq '') {
        Fail ("Campo obrigatorio ausente ou vazio no JSON: '" + $Name + "'.")
    }
    return ([string]$value).Trim()
}

function ConvertTo-HtmlText {
    param([string]$Text)
    $out = $Text
    $out = $out.Replace('&', '&amp;')
    $out = $out.Replace('<', '&lt;')
    $out = $out.Replace('>', '&gt;')
    $out = $out.Replace('"', '&quot;')
    return $out
}

function ConvertTo-JsonString {
    param([string]$Text)
    $quoted = ConvertTo-Json -InputObject $Text -Compress
    return [string]$quoted
}

function ConvertTo-HoraJson {
    param([string]$Text)
    if ([string]::IsNullOrWhiteSpace($Text)) { return $null }
    if ($Text -match '(?i)fechado') { return $null }
    if ($Text -match ('(\d{1,2})h\s*(?:as|' + $A_GRAVE + 's)\s*(\d{1,2})h')) {
        $h1 = [int]$Matches[1]
        $h2 = [int]$Matches[2]
        return ('{0:00}:00-{1:00}:00' -f $h1, $h2)
    }
    return $null
}

function Format-Replacement {
    param([string]$Text)
    return $Text.Replace('$', '$$')
}

function Replace-Regex {
    param([string]$Text, [string]$Pattern, [string]$Replacement)
    return [regex]::Replace($Text, $Pattern, $Replacement)
}

function Write-Utf8NoBom {
    param([string]$Path, [string]$Content)
    $encoding = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($Path, $Content, $encoding)
}

try {
    # --- Validacao dos parametros -------------------------------------------------
    $niches = @{
        'barbearia-premium' = @{
            Nome              = 'Barbearia Exemplo'
            NomeHtml          = 'Barbearia Exemplo'
            Logradouro        = 'Rua Exemplo, 100'
            HorarioSemana     = ('09h ' + $A_GRAVE + 's 20h')
            HorarioSabado     = ('08h ' + $A_GRAVE + 's 18h')
            HorarioDomingo    = $null
            JsonDiasSemana    = 'Mo-Fr'
            JsonDiasSabado    = 'Sa'
            JsonDiasDomingo   = $null
            NotaDisplay       = '4,9'
            NotaJson          = '4.9'
            QtdAvaliacoes     = '320'
            Marca             = 'BE'
            ExigeSabado       = $true
            ExigeDomingo      = $false
        }
        'pequeno-comercio' = @{
            Nome              = ('Caf' + $E_ACUTE + ' & Padaria Exemplo')
            NomeHtml          = ('Caf' + $E_ACUTE + ' &amp; Padaria Exemplo')
            Logradouro        = 'Av. Exemplo, 250'
            HorarioSemana     = ('07h ' + $A_GRAVE + 's 19h')
            HorarioSabado     = $null
            HorarioDomingo    = ('08h ' + $A_GRAVE + 's 13h')
            JsonDiasSemana    = 'Mo-Sa'
            JsonDiasSabado    = $null
            JsonDiasDomingo   = 'Su'
            NotaDisplay       = '4,8'
            NotaJson          = '4.8'
            QtdAvaliacoes     = '215'
            Marca             = 'CE'
            ExigeSabado       = $false
            ExigeDomingo      = $true
        }
        'alto-ticket' = @{
            Nome              = ('Cl' + $I_ACUTE + 'nica & Est' + $E_ACUTE + 'tica Exemplo')
            NomeHtml          = ('Cl' + $I_ACUTE + 'nica &amp; Est' + $E_ACUTE + 'tica Exemplo')
            Logradouro        = 'Rua Exemplo, 400'
            HorarioSemana     = ('08h ' + $A_GRAVE + 's 19h')
            HorarioSabado     = ('08h ' + $A_GRAVE + 's 13h')
            HorarioDomingo    = $null
            JsonDiasSemana    = 'Mo-Fr'
            JsonDiasSabado    = 'Sa'
            JsonDiasDomingo   = $null
            NotaDisplay       = '5,0'
            NotaJson          = '5.0'
            QtdAvaliacoes     = '180'
            Marca             = 'CE'
            ExigeSabado       = $true
            ExigeDomingo      = $false
        }
    }

    if (-not $niches.ContainsKey($Nicho)) {
        Fail ("Nicho invalido: '" + $Nicho + "'. Use barbearia-premium, pequeno-comercio ou alto-ticket.")
    }
    $meta = $niches[$Nicho]

    if ($Slug -notmatch '^[a-z0-9]+(?:-[a-z0-9]+)*$') {
        Fail ("Slug invalido: '" + $Slug + "'. Use apenas minusculas, numeros e hifen (ex.: cliente-exemplo).")
    }

    if (-not (Test-Path -LiteralPath $ConfigPath -PathType Leaf)) {
        Fail ("Config nao encontrada: " + $ConfigPath)
    }

    $templateDir = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot ('..\templates\' + $Nicho)))
    if (-not (Test-Path -LiteralPath $templateDir -PathType Container)) {
        Fail ("Molde nao encontrado: " + $templateDir)
    }

    if ([string]::IsNullOrWhiteSpace($OutputDir)) {
        $outDir = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\demos'))
    } else {
        $outDir = [System.IO.Path]::GetFullPath($OutputDir)
    }

    # --- Leitura e validacao do JSON do cliente -----------------------------------
    try {
        $rawJson = [System.IO.File]::ReadAllText($ConfigPath, [System.Text.Encoding]::UTF8)
        $cfg = ConvertFrom-Json -InputObject $rawJson
    } catch {
        Fail ("JSON do cliente invalido: " + $_.Exception.Message)
    }
    if ($null -eq $cfg -or $cfg -is [string] -or $cfg -is [array]) {
        Fail 'O JSON do cliente deve ser um objeto.'
    }

    $nome        = Get-Required $cfg 'nome'
    $bairro      = Get-Required $cfg 'bairro'
    $cidade      = Get-Required $cfg 'cidade'
    $uf          = Get-Required $cfg 'uf'
    $logradouro  = Get-Required $cfg 'endereco'
    $whatsapp    = (Get-Required $cfg 'whatsapp_e164') -replace '\D', ''
    $telefone    = Get-Required $cfg 'telefone_formatado'
    $siteUrl     = (Get-Required $cfg 'site_url').TrimEnd('/')
    $notaRaw     = Get-Required $cfg 'nota_google'
    $qtdRaw      = Get-Required $cfg 'qtd_avaliacoes'
    $horSemana   = Get-Required $cfg 'horario_semana'

    if ($uf -notmatch '^[A-Za-z]{2}$') { Fail 'Campo uf deve ter 2 letras (ex.: CE).' }
    if ($whatsapp -notmatch '^\d{12,15}$') { Fail 'Campo whatsapp_e164 deve conter de 12 a 15 digitos (ex.: 5585988887777).' }
    if ($siteUrl -notmatch '^https?://') { Fail 'Campo site_url deve comecar com http:// ou https://.' }
    $notaNorm = $notaRaw.Replace(',', '.')
    $notaValor = 0.0
    if (-not [double]::TryParse($notaNorm, [System.Globalization.NumberStyles]::Float, [System.Globalization.CultureInfo]::InvariantCulture, [ref]$notaValor)) {
        Fail 'Campo nota_google deve ser numerico (ex.: 4.9).'
    }
    if ($notaValor -lt 0 -or $notaValor -gt 5) { Fail 'Campo nota_google deve estar entre 0 e 5.' }
    if ($qtdRaw -notmatch '^\d+$') { Fail 'Campo qtd_avaliacoes deve ser um numero inteiro.' }

    $horSabado = Get-Opt $cfg 'horario_sabado'
    $horDomingo = Get-Opt $cfg 'horario_domingo'
    if ($meta.ExigeSabado) {
        if ($null -eq $horSabado -or ([string]$horSabado).Trim() -eq '') { Fail "Campo obrigatorio para o nicho '$Nicho': 'horario_sabado'." }
    }
    if ($meta.ExigeDomingo) {
        if ($null -eq $horDomingo -or ([string]$horDomingo).Trim() -eq '') { Fail "Campo obrigatorio para o nicho '$Nicho': 'horario_domingo'." }
    }

    $enderecoCompleto = Get-Opt $cfg 'endereco_completo'
    if ($null -eq $enderecoCompleto -or ([string]$enderecoCompleto).Trim() -eq '') {
        $enderecoCompleto = ("" + $logradouro + " " + $DASH + " " + $bairro + ", " + $cidade + " - " + $uf)
    } else {
        $enderecoCompleto = ([string]$enderecoCompleto).Trim()
    }

    $descricao = Get-Opt $cfg 'descricao'
    if ($null -eq $descricao -or ([string]$descricao).Trim() -eq '') {
        $descricao = ("" + $nome + " em " + $cidade + " - " + $uf + ". Atendimento e contato direto pelo WhatsApp.")
    } else {
        $descricao = ([string]$descricao).Trim()
    }

    $marca = Get-Opt $cfg 'brand_mark'
    if ($null -eq $marca -or ([string]$marca).Trim() -eq '') {
        $marca = $meta.Marca
    } else {
        $marca = ([string]$marca).Trim()
    }

    $shortName = Get-Opt $cfg 'short_name'
    if ($null -eq $shortName -or ([string]$shortName).Trim() -eq '') {
        $shortName = $nome
    } else {
        $shortName = ([string]$shortName).Trim()
    }

    $registro = Get-Opt $cfg 'registro_profissional'
    if ($null -eq $registro) { $registro = '' } else { $registro = ([string]$registro).Trim() }

    $linkAgendamento = Get-Opt $cfg 'link_agendamento_externo'
    if ($null -eq $linkAgendamento -or ([string]$linkAgendamento).Trim() -eq '') {
        $linkAgendamento = ('https://wa.me/' + $whatsapp)
    } else {
        $linkAgendamento = ([string]$linkAgendamento).Trim()
    }

    $linkMaps = Get-Opt $cfg 'link_maps'
    if ($null -eq $linkMaps -or ([string]$linkMaps).Trim() -eq '') {
        $linkMaps = ('https://maps.google.com/?q=' + [System.Uri]::EscapeDataString($enderecoCompleto))
    } else {
        $linkMaps = ([string]$linkMaps).Trim()
    }

    $notaDisplay = $notaNorm.Replace('.', ',')

    # --- Destino ------------------------------------------------------------------
    $destDir = Join-Path $outDir $Slug
    $zipPath = Join-Path $outDir ($Slug + '.zip')

    if (Test-Path -LiteralPath $destDir) {
        if (-not $Force) { Fail ("Destino ja existe: " + $destDir + ". Use -Force para sobrescrever.") }
        Remove-Item -LiteralPath $destDir -Recurse -Force
    }
    if (Test-Path -LiteralPath $zipPath) {
        if (-not $Force) { Fail ("Zip ja existe: " + $zipPath + ". Use -Force para sobrescrever.") }
        Remove-Item -LiteralPath $zipPath -Force
    }

    if (-not (Test-Path -LiteralPath $outDir -PathType Container)) {
        New-Item -ItemType Directory -Path $outDir -Force | Out-Null
    }

    New-Item -ItemType Directory -Path $destDir -Force | Out-Null
    Get-ChildItem -LiteralPath $templateDir -Force | ForEach-Object {
        Copy-Item -LiteralPath $_.FullName -Destination $destDir -Recurse -Force
    }
    $templateReadme = Join-Path $destDir 'README.md'
    if (Test-Path -LiteralPath $templateReadme) { Remove-Item -LiteralPath $templateReadme -Force }

    # --- Mapa de substituicoes ----------------------------------------------------
    $map = New-Object System.Collections.Specialized.OrderedDictionary
    function Add-Repl {
        param($Map, [string]$From, [string]$To)
        if ([string]::IsNullOrEmpty($From)) { return }
        if ($Map.Contains($From)) { return }
        $Map.Add($From, $To)
    }

    # Endereco completo antes do logradouro isolado.
    Add-Repl $map ($meta.Logradouro + ' ' + $DASH + ' Bairro Exemplo, Fortaleza - CE') $enderecoCompleto
    Add-Repl $map ($meta.Logradouro + ' - Bairro Exemplo, Fortaleza - CE') $enderecoCompleto
    Add-Repl $map $meta.Logradouro $logradouro

    # Nome (variantes HTML-escapadas primeiro).
    if ($meta.NomeHtml -ne $meta.Nome) {
        Add-Repl $map $meta.NomeHtml (ConvertTo-HtmlText $nome)
    }
    Add-Repl $map $meta.Nome $nome
    if ($Nicho -eq 'alto-ticket') {
        Add-Repl $map ('Cl' + $I_ACUTE + 'nica Exemplo') $nome
    }

    Add-Repl $map 'Bairro Exemplo' $bairro
    Add-Repl $map 'Fortaleza - CE' ($cidade + ' - ' + $uf)
    Add-Repl $map ('Fortaleza ' + $BULL + ' CE') ($cidade + ' ' + $BULL + ' ' + $uf)
    Add-Repl $map 'Fortaleza' $cidade

    Add-Repl $map '5585900000000' $whatsapp
    Add-Repl $map '(85) 90000-0000' $telefone

    Add-Repl $map 'https://exemplo.com.br/agendar' ($siteUrl + '/agendar')
    Add-Repl $map 'https://exemplo.com.br' $siteUrl
    Add-Repl $map 'https://maps.google.com/?q=Fortaleza+CE' $linkMaps

    Add-Repl $map ('<strong>' + $meta.NotaDisplay + '</strong>') ('<strong>' + $notaDisplay + '</strong>')
    Add-Repl $map ('"ratingValue": "' + $meta.NotaJson + '"') ('"ratingValue": "' + $notaNorm + '"')
    $avalLabel = ('avalia' + $C_CEDIL + $O_TILDE + 'es')
    Add-Repl $map ($meta.QtdAvaliacoes + ' ' + $avalLabel) ($qtdRaw + ' ' + $avalLabel)
    Add-Repl $map ('"reviewCount": "' + $meta.QtdAvaliacoes + '"') ('"reviewCount": "' + $qtdRaw + '"')

    Add-Repl $map $meta.HorarioSemana $horSemana
    if ($null -ne $meta.HorarioSabado) { Add-Repl $map $meta.HorarioSabado ([string]$horSabado) }
    if ($null -ne $meta.HorarioDomingo) { Add-Repl $map $meta.HorarioDomingo ([string]$horDomingo) }
    if ($Nicho -eq 'pequeno-comercio' -and $null -ne $horSabado) {
        # O molde de pequeno comercio cobre sabado no horario da semana; nao ha campo separado.
        $null = $horSabado
    }

    Add-Repl $map ('<span class="brand-mark" aria-hidden="true">' + $meta.Marca + '</span>') ('<span class="brand-mark" aria-hidden="true">' + $marca + '</span>')

    if ($Nicho -eq 'alto-ticket') {
        if ([string]::IsNullOrWhiteSpace($registro)) { $registro = 'Registro profissional sob consulta' }
        Add-Repl $map 'Registro Exemplo 0000' $registro
    }

    # --- Aplicacao das substituicoes e higienizacao ------------------------------
    $textExtensions = @('.html', '.css', '.js', '.json', '.txt', '.xml', '.webmanifest')
    $textFiles = Get-ChildItem -LiteralPath $destDir -Recurse -File | Where-Object { $textExtensions -contains $_.Extension.ToLowerInvariant() }

    $horasEntradas = @()
    $hSemanaJson = ConvertTo-HoraJson $horSemana
    if ($null -ne $hSemanaJson) { $horasEntradas += ('"' + $meta.JsonDiasSemana + ' ' + $hSemanaJson + '"') }
    if ($null -ne $meta.JsonDiasSabado -and -not [string]::IsNullOrWhiteSpace([string]$horSabado)) {
        $hSabadoJson = ConvertTo-HoraJson ([string]$horSabado)
        if ($null -ne $hSabadoJson) { $horasEntradas += ('"' + $meta.JsonDiasSabado + ' ' + $hSabadoJson + '"') }
    }
    if ($null -ne $meta.JsonDiasDomingo -and -not [string]::IsNullOrWhiteSpace([string]$horDomingo)) {
        $hDomingoJson = ConvertTo-HoraJson ([string]$horDomingo)
        if ($null -ne $hDomingoJson) { $horasEntradas += ('"' + $meta.JsonDiasDomingo + ' ' + $hDomingoJson + '"') }
    }

    $descHtml = ConvertTo-HtmlText $descricao
    $descJson = ConvertTo-JsonString $descricao
    $enderecoJson = ConvertTo-JsonString $enderecoCompleto

    foreach ($file in $textFiles) {
        $text = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)

        foreach ($entry in $map.GetEnumerator()) {
            $text = $text.Replace([string]$entry.Key, [string]$entry.Value)
        }

        # JSON-LD: descricao e faixa de horarios coerentes com os dados do cliente.
        $text = Replace-Regex $text '("description"\s*:\s*)"[^"]*"' ('$1' + (Format-Replacement $descJson))
        if ($horasEntradas.Count -gt 0) {
            $horasJson = '[' + ($horasEntradas -join ', ') + ']'
            $text = Replace-Regex $text '"openingHours"\s*:\s*\[[^\]]*\]' ('"openingHours": ' + (Format-Replacement $horasJson))
        }
        $text = Replace-Regex $text '"addressRegion"\s*:\s*"[A-Za-z]{2}"' ('"addressRegion": "' + $uf.ToUpperInvariant() + '"')

        # Webmanifest: descricao e nome curto do cliente.
        if ($file.Name -eq 'site.webmanifest') {
            $text = Replace-Regex $text '("description"\s*:\s*)"[^"]*"' ('$1' + (Format-Replacement $descJson))
            $shortJson = ConvertTo-JsonString $shortName
            $text = Replace-Regex $text '"short_name"\s*:\s*"[^"]*"' ('"short_name": ' + (Format-Replacement $shortJson))
        }

        # Meta description do HTML.
        if ($file.Extension.ToLowerInvariant() -eq '.html') {
            $text = Replace-Regex $text '(<meta name="description" content=")[^"]*(")' ('$1' + (Format-Replacement $descHtml) + '$2')
            $text = Replace-Regex $text '(<meta property="og:description" content=")[^"]*(")' ('$1' + (Format-Replacement $descHtml) + '$2')
        }

        # Higienizacao dos marcadores de molde.
        $text = Replace-Regex $text '\s*<span class="badge-exemplo">EXEMPLO</span>' ''
        $text = Replace-Regex $text '\s*<small class="preview-note">[^<]*</small>' ''
        $text = Replace-Regex $text '(?s)\s*<div class="container footer-bottom">.*?</div>' ''
        $text = Replace-Regex $text '\s*\(Mensagem de EXEMPLO\)' ''
        $text = Replace-Regex $text '\s*\(EXEMPLO\)' ''
        $text = Replace-Regex $text 'Cliente Exemplo' 'Cliente'

        Write-Utf8NoBom -Path $file.FullName -Content $text
    }

    # --- Validacoes do pacote ------------------------------------------------------
    $problemas = New-Object System.Collections.Generic.List[string]
    $padroesResiduo = @('EXEMPLO', '5585900000000', '(85) 90000-0000', 'exemplo.com.br')

    $generatedText = Get-ChildItem -LiteralPath $destDir -Recurse -File | Where-Object { $textExtensions -contains $_.Extension.ToLowerInvariant() }
    foreach ($file in $generatedText) {
        $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
        foreach ($pattern in $padroesResiduo) {
            if ($content.Contains($pattern)) {
                $problemas.Add(($file.FullName.Substring($destDir.Length + 1) + ': residuo "' + $pattern + '"'))
            }
        }
        if ($content -match '\{\{[^}]+\}\}') {
            $problemas.Add(($file.FullName.Substring($destDir.Length + 1) + ': placeholder {{...}} nao substituido'))
        }
    }

    if ($problemas.Count -gt 0) {
        Fail ("Residuos de exemplo encontrados:`n - " + ($problemas -join "`n - "))
    }

    $manifestPath = Join-Path $destDir 'site.webmanifest'
    if (Test-Path -LiteralPath $manifestPath) {
        try {
            $null = ConvertFrom-Json -InputObject ([System.IO.File]::ReadAllText($manifestPath, [System.Text.Encoding]::UTF8))
        } catch {
            Fail ("site.webmanifest nao e JSON valido: " + $_.Exception.Message)
        }
    } else {
        Fail 'site.webmanifest ausente no pacote gerado.'
    }

    $indexPath = Join-Path $destDir 'index.html'
    if (-not (Test-Path -LiteralPath $indexPath)) { Fail 'index.html ausente no pacote gerado.' }
    $indexHtml = [System.IO.File]::ReadAllText($indexPath, [System.Text.Encoding]::UTF8)
    $ldMatches = [regex]::Matches($indexHtml, '(?s)<script type="application/ld\+json">(.*?)</script>')
    if ($ldMatches.Count -eq 0) { Fail 'Nenhum bloco JSON-LD encontrado em index.html.' }
    $bloco = 0
    foreach ($match in $ldMatches) {
        $bloco++
        try {
            $null = ConvertFrom-Json -InputObject $match.Groups[1].Value
        } catch {
            Fail ("JSON-LD bloco #" + $bloco + " invalido: " + $_.Exception.Message)
        }
    }

    $appJs = Join-Path $destDir 'app.js'
    $nodeCmd = Get-Command node -ErrorAction SilentlyContinue
    if ($null -ne $nodeCmd -and (Test-Path -LiteralPath $appJs)) {
        $nodeOutput = & $nodeCmd.Source --check $appJs 2>&1
        if ($LASTEXITCODE -ne 0) {
            Fail ("node --check falhou em app.js:`n" + ($nodeOutput | Out-String))
        }
        Write-Host '[OK] node --check app.js'
    } else {
        Write-Host '[AVISO] node nao encontrado; node --check ignorado.'
    }

    $favicon = Join-Path $destDir 'favicon.svg'
    if (-not (Test-Path -LiteralPath $favicon)) { Fail 'favicon.svg ausente no pacote gerado.' }

    # --- Zip ----------------------------------------------------------------------
    if (-not $SkipZip) {
        Add-Type -AssemblyName System.IO.Compression.FileSystem | Out-Null
        Add-Type -AssemblyName System.IO.Compression | Out-Null

        $zipStream = [System.IO.Compression.ZipFile]::Open($zipPath, [System.IO.Compression.ZipArchiveMode]::Create)
        try {
            $arquivosZip = Get-ChildItem -LiteralPath $destDir -Recurse -File
            foreach ($arquivo in $arquivosZip) {
                $relativo = $arquivo.FullName.Substring($destDir.Length + 1).Replace('\', '/')
                $entrada = $zipStream.CreateEntry($relativo, [System.IO.Compression.CompressionLevel]::Optimal)
                $entradaStream = $entrada.Open()
                $origemStream = [System.IO.File]::OpenRead($arquivo.FullName)
                try {
                    $origemStream.CopyTo($entradaStream)
                } finally {
                    $origemStream.Dispose()
                    $entradaStream.Dispose()
                }
            }
        } finally {
            $zipStream.Dispose()
        }

        $zip = [System.IO.Compression.ZipFile]::OpenRead($zipPath)
        try {
            $nomes = @($zip.Entries | ForEach-Object { $_.FullName.Replace('\', '/') })
            if ($nomes -notcontains 'index.html') { Fail 'O zip nao tem index.html na raiz.' }
            foreach ($nome in $nomes) {
                if ($nome -match '(^|/)README\.md$') { Fail ('O zip contem README.md: ' + $nome) }
                if ($nome -like ($Slug + '/*')) { Fail ('O zip tem pasta raiz extra: ' + $nome) }
            }
            if ($nomes.Count -lt 6) { Fail ('Zip com poucas entradas: ' + $nomes.Count) }
        } finally {
            $zip.Dispose()
        }
        Write-Host ('[OK] Zip: ' + $zipPath)
    }

    Write-Host ('[OK] Previa gerada: ' + $destDir)
    exit 0
} catch {
    Write-Error ("[ERRO] " + $_.Exception.Message)
    exit 1
}
