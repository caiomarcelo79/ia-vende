$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$geradorPath = Join-Path $projectRoot 'src\gerador\gerar_previa.ps1'
$templatesDir = Join-Path $projectRoot 'src\templates'
$demosDir = Join-Path $projectRoot 'src\demos'
$psExe = Join-Path $PSHOME 'powershell.exe'

$script:Pass = 0
$script:Fail = 0
$script:Failures = New-Object System.Collections.Generic.List[string]

function Check {
    param([string]$Name, [bool]$Condition, [string]$Detail = '')
    if ($Condition) {
        $script:Pass++
        Write-Host ('PASS - ' + $Name)
    } else {
        $script:Fail++
        $script:Failures.Add($Name + ' :: ' + $Detail)
        Write-Host ('FAIL - ' + $Name + ' :: ' + $Detail)
    }
}

function Write-JsonFile {
    param([string]$Path, $Object)
    $json = ConvertTo-Json -InputObject $Object -Depth 6
    $encoding = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($Path, $json, $encoding)
}

function Invoke-Generator {
    param(
        [string]$Nicho,
        [string]$Slug,
        [string]$ConfigPath,
        [string]$OutDir,
        [switch]$Force
    )
    $arguments = @(
        '-NoProfile',
        '-ExecutionPolicy', 'Bypass',
        '-File', $geradorPath,
        '-Nicho', $Nicho,
        '-Slug', $Slug,
        '-ConfigPath', $ConfigPath,
        '-OutputDir', $OutDir
    )
    if ($Force) { $arguments += '-Force' }
    $previous = $ErrorActionPreference
    $ErrorActionPreference = 'Continue'
    try {
        $output = & $psExe @arguments 2>&1 | Out-String
        $code = $LASTEXITCODE
    } finally {
        $ErrorActionPreference = $previous
    }
    return [pscustomobject]@{
        ExitCode = $code
        Output   = $output
    }
}

function Get-TreeSignature {
    param([string]$Path)
    $files = Get-ChildItem -LiteralPath $Path -Recurse -File | Sort-Object FullName
    $lines = foreach ($f in $files) {
        $hash = (Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash
        $f.FullName + '|' + $hash
    }
    return ($lines -join "`n")
}

function Test-Package {
    param([string]$Nicho, [string]$Slug, [string]$OutDir, [string]$Nome, [string]$SiteHost, [string]$Telefone)

    $dest = Join-Path $OutDir $Slug
    $zip = Join-Path $OutDir ($Slug + '.zip')
    $label = '[' + $Nicho + '] '

    Check ($label + 'pasta gerada') (Test-Path -LiteralPath $dest -PathType Container) $dest
    Check ($label + 'zip gerado') (Test-Path -LiteralPath $zip -PathType Leaf) $zip

    $indexPath = Join-Path $dest 'index.html'
    $indexOk = Test-Path -LiteralPath $indexPath
    Check ($label + 'index.html existe') $indexOk $indexPath
    if (-not $indexOk) { return }

    $index = [System.IO.File]::ReadAllText($indexPath, [System.Text.Encoding]::UTF8)
    Check ($label + 'nome do cliente no HTML') ($index.Contains($Nome)) $Nome
    Check ($label + 'site do cliente no HTML') ($index.Contains($SiteHost)) $SiteHost
    Check ($label + 'telefone formatado no HTML') ($index.Contains($Telefone)) $Telefone

    Check ($label + 'README removido') (-not (Test-Path -LiteralPath (Join-Path $dest 'README.md'))) 'README.md presente'
    Check ($label + 'assets preservados') (Test-Path -LiteralPath (Join-Path $dest 'assets\images')) 'assets\images ausente'
    Check ($label + 'favicon presente') (Test-Path -LiteralPath (Join-Path $dest 'favicon.svg')) 'favicon.svg ausente'

    $residuos = @{}
    $padroes = @('EXEMPLO', '5585900000000', '(85) 90000-0000', 'exemplo.com.br', '{{')
    $textExt = @('.html', '.css', '.js', '.json', '.txt', '.xml', '.webmanifest')
    $textFiles = Get-ChildItem -LiteralPath $dest -Recurse -File | Where-Object { $textExt -contains $_.Extension.ToLowerInvariant() }
    foreach ($file in $textFiles) {
        $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
        foreach ($pattern in $padroes) {
            if ($content.Contains($pattern)) {
                $residuos[$file.Name + ':' + $pattern] = $true
            }
        }
    }
    Check ($label + 'sem residuos de exemplo') ($residuos.Count -eq 0) ($residuos.Keys -join ', ')

    $manifestPath = Join-Path $dest 'site.webmanifest'
    $manifestOk = $false
    $shortName = ''
    try {
        $manifest = ConvertFrom-Json -InputObject ([System.IO.File]::ReadAllText($manifestPath, [System.Text.Encoding]::UTF8))
        $manifestOk = $true
        $shortName = [string]$manifest.short_name
    } catch {
        $manifestOk = $false
    }
    Check ($label + 'site.webmanifest JSON valido') $manifestOk 'parse falhou'
    Check ($label + 'short_name do cliente') ($shortName -eq $Nome) $shortName

    $ld = [regex]::Matches($index, '(?s)<script type="application/ld\+json">(.*?)</script>')
    $ldOk = $ld.Count -ge 1
    if ($ldOk) {
        foreach ($m in $ld) {
            try {
                $null = ConvertFrom-Json -InputObject $m.Groups[1].Value
            } catch {
                $ldOk = $false
            }
        }
    }
    Check ($label + 'JSON-LD valido') $ldOk ('blocos=' + $ld.Count)

    if (Test-Path -LiteralPath $zip -PathType Leaf) {
        Add-Type -AssemblyName System.IO.Compression.FileSystem | Out-Null
        $archive = [System.IO.Compression.ZipFile]::OpenRead($zip)
        try {
            $names = @($archive.Entries | ForEach-Object { $_.FullName.Replace('\', '/') })
            Check ($label + 'zip com index.html na raiz') ($names -contains 'index.html') ($names -join ', ')
            Check ($label + 'zip sem README') (@($names | Where-Object { $_ -match '(^|/)README\.md$' }).Count -eq 0) ($names -join ', ')
            Check ($label + 'zip sem pasta raiz extra') (@($names | Where-Object { $_ -match ('^' + [regex]::Escape($Slug) + '/') }).Count -eq 0) ($names -join ', ')
            Check ($label + 'zip com assets') (@($names | Where-Object { $_ -like 'assets/images/*' }).Count -ge 1) ($names -join ', ')
        } finally {
            $archive.Dispose()
        }
    }
}

$tempRoot = Join-Path ([System.IO.Path]::GetTempPath()) ('test_gerar_previa_' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $tempRoot -Force | Out-Null

$templatesBefore = Get-TreeSignature $templatesDir
$demosExistedBefore = Test-Path -LiteralPath $demosDir

$base = @{
    bairro            = 'Aldeota'
    cidade            = 'Fortaleza'
    uf                = 'CE'
    whatsapp_e164     = '5585911112222'
    telefone_formatado = '(85) 91111-2222'
    site_url          = 'https://alfabarbearia.com.br'
    nota_google       = '4.9'
    qtd_avaliacoes    = '321'
    horario_semana    = '09h as 20h'
}

$configs = @{}

$c = $base.Clone()
$c['nome'] = 'Barbearia Teste Alfa'
$c['endereco'] = 'Rua Alfa, 123'
$c['horario_sabado'] = '08h as 18h'
$c['brand_mark'] = 'TA'
$configs['barbearia-premium'] = $c

$c = $base.Clone()
$c['bairro'] = 'Meireles'
$c['whatsapp_e164'] = '5585922223333'
$c['telefone_formatado'] = '(85) 92222-3333'
$c['site_url'] = 'https://betapadaria.com.br'
$c['nome'] = 'Padaria Teste Beta'
$c['endereco'] = 'Av. Beta, 250'
$c['horario_domingo'] = '08h as 13h'
$configs['pequeno-comercio'] = $c

$c = $base.Clone()
$c['bairro'] = 'Varjota'
$c['whatsapp_e164'] = '5585933334444'
$c['telefone_formatado'] = '(85) 93333-4444'
$c['site_url'] = 'https://gamaclinica.com.br'
$c['nome'] = 'Clinica Teste Gama'
$c['endereco'] = 'Rua Gama, 400'
$c['horario_sabado'] = '08h as 13h'
$c['registro_profissional'] = 'RQE 12345'
$configs['alto-ticket'] = $c

$siteHosts = @{
    'barbearia-premium' = 'alfabarbearia.com.br'
    'pequeno-comercio'  = 'betapadaria.com.br'
    'alto-ticket'       = 'gamaclinica.com.br'
}

$telefones = @{
    'barbearia-premium' = '(85) 91111-2222'
    'pequeno-comercio'  = '(85) 92222-3333'
    'alto-ticket'       = '(85) 93333-4444'
}

try {
    # --- Casos positivos ---------------------------------------------------------
    foreach ($nicho in @('barbearia-premium', 'pequeno-comercio', 'alto-ticket')) {
        $slug = 'cliente-teste-' + $nicho
        $configPath = Join-Path $tempRoot ($nicho + '.json')
        $outDir = Join-Path $tempRoot ('out_' + $nicho)
        Write-JsonFile -Path $configPath -Object $configs[$nicho]

        $result = Invoke-Generator -Nicho $nicho -Slug $slug -ConfigPath $configPath -OutDir $outDir -Force
        Check ('[' + $nicho + '] gerador exit 0') ($result.ExitCode -eq 0) ($result.Output.Trim())

        Test-Package -Nicho $nicho -Slug $slug -OutDir $outDir -Nome $configs[$nicho].nome -SiteHost $siteHosts[$nicho] -Telefone $telefones[$nicho]
    }

    # --- Casos negativos -------------------------------------------------------
    $validConfig = Join-Path $tempRoot 'barbearia-premium.json'
    $negOut = Join-Path $tempRoot 'negativos'

    $r = Invoke-Generator -Nicho 'nicho-inexistente' -Slug 'neg-nicho' -ConfigPath $validConfig -OutDir $negOut -Force
    Check '[neg] nicho invalido falha' ($r.ExitCode -ne 0) ('exit=' + $r.ExitCode)

    $r = Invoke-Generator -Nicho 'barbearia-premium' -Slug 'neg-config' -ConfigPath (Join-Path $tempRoot 'nao-existe.json') -OutDir $negOut -Force
    Check '[neg] config ausente falha' ($r.ExitCode -ne 0) ('exit=' + $r.ExitCode)

    $incompleto = @{
        bairro = 'Centro'
        cidade = 'Fortaleza'
        uf = 'CE'
        endereco = 'Rua Sem Nome, 1'
        whatsapp_e164 = '5585944445555'
        telefone_formatado = '(85) 94444-5555'
        site_url = 'https://incompleta.com.br'
        nota_google = '4.5'
        qtd_avaliacoes = '10'
        horario_semana = '09h as 18h'
        horario_sabado = '09h as 13h'
    }
    $incompletoPath = Join-Path $tempRoot 'incompleto.json'
    Write-JsonFile -Path $incompletoPath -Object $incompleto
    $r = Invoke-Generator -Nicho 'barbearia-premium' -Slug 'neg-incompleto' -ConfigPath $incompletoPath -OutDir $negOut -Force
    Check '[neg] config incompleta falha' ($r.ExitCode -ne 0) ('exit=' + $r.ExitCode)

    $ficticio = $configs['barbearia-premium'].Clone()
    $ficticio['whatsapp_e164'] = '5585900000000'
    $ficticioPath = Join-Path $tempRoot 'ficticio.json'
    Write-JsonFile -Path $ficticioPath -Object $ficticio
    $r = Invoke-Generator -Nicho 'barbearia-premium' -Slug 'neg-ficticio' -ConfigPath $ficticioPath -OutDir $negOut -Force
    Check '[neg] telefone ficticio 5585900000000 falha' ($r.ExitCode -ne 0) ('exit=' + $r.ExitCode)

    $placeholder = $configs['barbearia-premium'].Clone()
    $placeholder['nome'] = 'Barbearia {{NOME}}'
    $placeholderPath = Join-Path $tempRoot 'placeholder.json'
    Write-JsonFile -Path $placeholderPath -Object $placeholder
    $r = Invoke-Generator -Nicho 'barbearia-premium' -Slug 'neg-placeholder' -ConfigPath $placeholderPath -OutDir $negOut -Force
    Check '[neg] placeholder {{NOME}} falha' ($r.ExitCode -ne 0) ('exit=' + $r.ExitCode)

    # --- Integridade dos moldes e de src\demos --------------------------------
    $templatesAfter = Get-TreeSignature $templatesDir
    Check 'templates originais intactos' ($templatesBefore -eq $templatesAfter) 'assinatura SHA256 mudou'

    $demosExistedAfter = Test-Path -LiteralPath $demosDir
    Check 'src\demos nao foi tocado' ($demosExistedBefore -eq $demosExistedAfter) 'src\demos mudou de estado'
    Check 'nenhum slug de teste em src\demos' (-not (Test-Path -LiteralPath (Join-Path $demosDir 'cliente-teste-barbearia-premium'))) 'slug de teste vazou'

} finally {
    if (Test-Path -LiteralPath $tempRoot) {
        Remove-Item -LiteralPath $tempRoot -Recurse -Force -ErrorAction SilentlyContinue
    }
}

Write-Host ''
Write-Host ('RESULTADO: ' + $script:Pass + ' aprovados, ' + $script:Fail + ' falhas')
if ($script:Fail -gt 0) {
    Write-Host 'FALHAS:'
    foreach ($f in $script:Failures) { Write-Host (' - ' + $f) }
    exit 1
}
exit 0
