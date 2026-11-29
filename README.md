# Atlas Botânico

Publicar:
1. No painel do Cloudflare: Workers & Pages > Criar > Pages > "Enviar arquivos" (Upload assets).
2. Dê um nome ao projeto (por exemplo, atlas-botanico-mbc) e arraste esta pasta inteira.
   Não há etapa de build: os arquivos já estão prontos.
   Pela linha de comando: npx wrangler pages deploy atlas-botanico --project-name atlas-botanico-mbc

Depois da primeira visita, o app funciona sem internet (sw.js guarda textos, fontes e as 132 imagens).
Ao mudar qualquer arquivo, gere um novo sw.js para que os aparelhos recebam a atualização.

Conteúdo: textos originais; ilustrações em domínio público do Wikimedia Commons (créditos dentro do app, em Ajustes > Créditos das imagens).

Para atualizar o sw.js depois de mudar arquivos: python3 ferramentas/gerar_sw.py .
