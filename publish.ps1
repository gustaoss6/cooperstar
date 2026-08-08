# Script de publicação para o GitHub remoto
Write-Host "Conectando o repositório local ao GitHub remoto..." -ForegroundColor Cyan

# 1. Adiciona o repositório remoto (se já não estiver adicionado)
if (git remote) {
    git remote remove origin
}
git remote add origin https://github.com/gustaoss6/cooperstar

# 2. Envia para a branch main
git push -u origin main

Write-Host "Processo concluído! Verifique seu repositório no GitHub." -ForegroundColor Green
