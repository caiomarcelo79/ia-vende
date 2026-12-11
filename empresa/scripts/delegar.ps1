[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$Agente,

    [Parameter(Mandatory = $true)]
    [string]$Task,

    [switch]$DryRun
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$EmpresaDir = Split-Path -Parent $ScriptDir
$OrganogramaPath = Join-Path $EmpresaDir 'organograma.json'
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)

if (-not (Test-Path -LiteralPath $OrganogramaPath)) {
    [Console]::Error.WriteLine("ERRO: Organograma nao encontrado em '$OrganogramaPath'.")
    exit 1
}

try {
    $OrganogramaRaw = [System.IO.File]::ReadAllText($OrganogramaPath, $Utf8NoBom)
    $Organograma = $OrganogramaRaw | ConvertFrom-Json
}
catch {
    [Console]::Error.WriteLine("ERRO: Falha ao ler/parsear '$OrganogramaPath': $($_.Exception.Message)")
    exit 1
}

$AgenteInfo = $null
foreach ($item in $Organograma.agentes) {
    if ($item.id -eq $Agente) {
        $AgenteInfo = $item
        break
    }
}

if ($null -eq $AgenteInfo) {
    [Console]::Error.WriteLine("ERRO: Agente '$Agente' nao esta cadastrado em organograma.json.")
    exit 1
}

if ($AgenteInfo.status -ne 'ATIVO') {
    [Console]::Error.WriteLine("ERRO: Agente '$Agente' nao esta ATIVO (status atual: '$($AgenteInfo.status)').")
    exit 1
}

if ([string]::IsNullOrWhiteSpace($AgenteInfo.prompt_path)) {
    [Console]::Error.WriteLine("ERRO: Agente '$Agente' (tipo '$($AgenteInfo.tipo)') nao possui prompt_path delegavel.")
    exit 1
}

$PromptRel = ($AgenteInfo.prompt_path -replace '^\./empresa/', '' -replace '^\.\\empresa\\', '')
$PromptRelWin = $PromptRel -replace '/', '\'
$PromptPath = Join-Path $EmpresaDir $PromptRelWin

if (-not (Test-Path -LiteralPath $PromptPath)) {
    [Console]::Error.WriteLine("ERRO: Arquivo de prompt do agente '$Agente' nao encontrado em '$PromptPath'.")
    exit 1
}

$TaskFileName = $Task
if (-not $TaskFileName.EndsWith('.md')) {
    $TaskFileName = "$Task.md"
}
$TaskPath = Join-Path (Join-Path $EmpresaDir 'tarefas') $TaskFileName

if (-not (Test-Path -LiteralPath $TaskPath)) {
    [Console]::Error.WriteLine("ERRO: Ticket '$TaskFileName' nao encontrado em '$TaskPath'.")
    exit 1
}

$Mensagem = "Execute integralmente ./empresa/tarefas/$TaskFileName e registre o resumo tecnico no final do arquivo."
$InterpreterCmd = Get-Command 'interpreter' -ErrorAction SilentlyContinue
$InterpreterStatus = 'NAO_INSTALADO'
if ($null -ne $InterpreterCmd) {
    $InterpreterStatus = 'DISPONIVEL'
}

if ($DryRun) {
    Write-Output 'VALIDACAO: OK'
    Write-Output "AGENTE: $Agente ($($AgenteInfo.cargo))"
    Write-Output "PROMPT_PATH: $PromptPath"
    Write-Output "TASK_PATH: $TaskPath"
    Write-Output "INTERPRETER_STATUS: $InterpreterStatus"
    Write-Output "COMANDO_EQUIVALENTE: interpreter -y --custom_instructions <conteudo de $($AgenteInfo.prompt_path)> -m `"$Mensagem`""
    exit 0
}

if ($null -eq $InterpreterCmd) {
    [Console]::Error.WriteLine("ERRO: O comando 'interpreter' (Open Interpreter) nao foi encontrado no PATH deste computador.")
    [Console]::Error.WriteLine("Para habilitar o Open Interpreter localmente, instale Python 3.10 ou 3.11, execute 'pip install open-interpreter' e configure a chave de API do modelo.")
    [Console]::Error.WriteLine("Alternativa imediata: execute a delegacao via subagente nativo usando o prompt '$PromptPath' e o ticket '$TaskPath'.")
    exit 2
}

$CustomInstructions = [System.IO.File]::ReadAllText($PromptPath, $Utf8NoBom)
& $InterpreterCmd.Source -y --custom_instructions $CustomInstructions -m $Mensagem
exit $LASTEXITCODE
