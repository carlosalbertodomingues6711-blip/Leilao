@echo off
echo ==================================================
echo   SUBINDO PROJETO LEILAO PREMIUM PARA O GITHUB
echo ==================================================
echo.
git add .
git commit -m "Final submission - Premium Auction System"
echo.
echo Tentando enviar para o repositorio...
echo Se pedir senha, use o seu TOKEN DE ACESSO do GitHub.
echo.
git push -u origin main
echo.
echo ==================================================
echo   PROCESSO CONCLUIDO! PRESSIONE QUALQUER TECLA.
echo ==================================================
pause
