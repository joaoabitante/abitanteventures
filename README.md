# João Abitante | Autista Empreende

Portfólio oficial de João Carlos Bueno Abitante em https://joao.abitante.net/. A Vercel publica a pasta public deste repositório ao integrar uma revisão na branch main.

## Manutenção

Trabalhe em branch, registre as mudanças no CHANGELOG e valide o Preview antes de integrar. O site é estático e não depende de bibliotecas externas. A configuração da Vercel fica em vercel.json. A pasta public é entregue byte a byte para manter as assinaturas de integridade. Ao editar CSS ou JavaScript, atualize os hashes SHA-384 nos documentos e na CSP. Teste o menu, os filtros e as abas após qualquer mudança.

## Rotas

- A página inicial, sites.html, marca.html e ontologia.html são públicas e constam no sitemap.xml.
- knowledge.jsonld, ontology.ttl e shapes.ttl documentam o catálogo. Revise os dados incorporados e llms.txt junto com o conteúdo visível.
- Preserve a verificação HTML do Search Console. O arquivo robots.txt permite a leitura do conteúdo público. Confira o sitemap e a indexação após publicações.
- A rota i.html mantém os links antigos de indicação para WhatsApp. Não inclua dados pessoais em testes ou registros. Essa rota não deve ser indexada.

A página principal prepara um e-mail no cliente local. Não há envio de formulário ao servidor nem scripts de análise de terceiros. Consulte SECURITY.md para os limites de privacidade.
