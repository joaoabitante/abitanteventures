# Contexto do ecossistema — 10 de dezembro de 2026

Para qualquer assistente (Claude, Codex, Cursor, Gemini ou outro). Leia este arquivo antes de mudar número, prazo, tabela ou texto de portfólio. O GitHub é a fonte da verdade. A Vercel só espelha o `main`. Não rode `vercel --prod` e não edite o painel.

Autor: João Carlos Bueno Abitante, contador CRC-SP 320961/O-4. Idioma dos sites: pt-BR, concreto, sem prometer função que não existe. Privacidade: nada de dado pessoal, nada de tracker, `Referrer-Policy: no-referrer`. Cada entrega atualiza o `CHANGELOG.md` quando o projeto tem um.

O diretório canônico dos sites está em quatro lugares do hub e os quatro têm de dizer a mesma coisa: card e JSON-LD de `index.html`, lista e JSON-LD de `sites.html` (`numberOfItems` hoje é 14), e `llms.txt`.

## O que está vigente

Conferido em 10/12/2026 e publicado no `main` nessa data. Não volte o texto para o que valia em outubro.

### CBS de 2027 — elisaofiscal.tax

Repositório `joaoabitante/elisaofiscal`. A Resolução do Senado nº 61, de 2026 (PRS 76/2026), aprovada em 09/12/2026 e publicada em 10/12/2026, fixa a alíquota de referência da CBS em **10,5%** para o exercício de 2027. O TCU tinha calculado 11,3% (Acórdão 2933/2026). A LC 214 tira 0,1 ponto em 2027 e 2028 para compensar o IBS de teste. A conta de 2027 usa **CBS de 10,4%** mais **0,1% de IBS de teste**. Nas compras da administração pública direta, de autarquias e de fundações, o redutor é **39,7%** (o TCU tinha 44,2%). Há exceções no art. 472, parágrafo único, da LC 214. A resolução vale só para 2027.

De 2028 em diante a alíquota cheia continua cenário: trava de 26,5% da LC 214 e cenário de 28% da Fazenda. Não copie 10,4% para 2028 ou anos seguintes. O seletor de 26,5% do simulador não pode alterar 2027.

Onde isso mora no código:

- `tax-rules.json`: `reforma_cronograma.anos.2027.cbs` é `0.104`. Em 2028–2033 `cbs` fica `null` e `cbs_cheia` fica verdadeiro, para a alíquota continuar saindo da referência vezes `cbs_share_do_total`. `anos.2027.reforma_tributaria.cbs_aliquota` também é `0.104`. 2026 continua `0.009`.
- `script.js` está minificado e é o arquivo que o site executa. A função `se` usa o `cbs` do ano quando ele não é nulo. O fallback, para o caso de o cronograma não carregar, tem `2027:{cbs:.104,ibs:.001,...}`. A pasta `src/` e o `build.py` não estão neste repositório: até voltarem, a alteração da CBS é no JSON e nesse trecho do `script.js`, não num rebuild que não existe aqui.
- `industria.html`: em 2027 `cbs` é o número `0.104`. 2028 permanece `"ref-0.001"`. Os testes que passam `aliqCbs: 0.088` para `formarPreco` medem a conta por dentro e não devem ser trocados.
- `sw.js`: o cache é `ahef-v1.1.3`. Se mudar regra que o service worker guarda, suba o nome do cache.
- A página de testes é `/#test`. Os testes de Novidades leem o HTML da linha do tempo e ainda precisam encontrar 2026, 2027, 2028, 2029, 2033, “não acaba em 2026”, “motor corretor”, “26,5%”, “0,1%” e “0,9%”. O selo diz “Nada é enviado, salvo ou compartilhado”. O teste procura essa frase, não “Nenhum dado é enviado”.
- `cclasstrib.json` está na v1.71, igual à tabela do verificador.

Não faça merge da branch `claude/eloquent-cannon-19kp07`: ela põe 10,4%, mas ainda diz que o PRS 76/2026 está “a promulgar” e não cita a Resolução 61, a publicação em 10/12 nem o redutor de 39,7%. Também não faça merge de `cursor/tcu-cbs-113-6525`, que usa 11,3% e redutor de 44,2%.

### cClassTrib — verificar.contbit.tax

Repositório `joaoabitante/Verificador-C.CLASSTRIB`. A tabela embarcada é o Informe Técnico 2025.002 **v1.71**, publicado em 30/10/2026 e conferido em 10/12/2026. Continuam **173 códigos** em **18 CST**. Não há v1.72 até essa data.

A v1.71 não criou código. Mudou o nome:

- `410003`: “Doações e amostras grátis sem contraprestação em benefício do doador”
- `410026`: “Doações e amostras grátis com anulação de crédito”
- `410999` permanece “Operações não onerosas sem previsão de tributação, não especificadas anteriormente”

O IT liga o indicador de DIR em `410003` e `410999`. A tabela guarda só `c` e `d`. O verificador confere se o código existe e se combina com o CST. Ele não classifica por DIR. Diga isso no texto. Não finja que a ferramenta olha o indicador.

A tabela está no objeto `TABELA` de `verificar.html`. A mesma tabela, no formato JSON, está em `cclasstrib.json` da Elisão. As duas têm de continuar iguais.

### MEI — mei.contbit.tax

Repositório `joaoabitante/simulador-financeiro-autista`. Lei Complementar nº 238, de 21/10/2026:

- 2026: teto de R$ 81.000 (cerca de R$ 6.750 por mês). Até 20% chega a R$ 97.200.
- 2027: teto de R$ 110.000 (cerca de R$ 9.166,67 por mês). Até 20% chega a R$ 132.000.
- A partir de 01/01/2028: teto de R$ 140.000 (cerca de R$ 11.666,67 por mês). Até 20% chega a R$ 168.000.

O art. 3º condiciona a ampliação à renúncia de receita na lei orçamentária de 2027 a 2029. A partir de 2027 o MEI pode ter até dois empregados. O DAS da conta é o de 2026: R$ 82,05 (comércio ou indústria), R$ 86,05 (serviços) ou R$ 87,05 (os dois), com salário mínimo de R$ 1.621. Não invente o DAS de 2027. Ele depende do salário mínimo do ano, que ainda não entra nesta versão.

No código, o ano padrão é 2026. O objeto `TETOS` em `index.html` guarda os três tetos. `conceitos.html` explica os mesmos números. `sw.js` usa o cache `simulador-v6`.

### NR-1 — nr1.abitante.net

Repositório `joaoabitante/Neurocompliance`. Desde 26/05/2026 a empresa com empregado CLT identifica, avalia e gerencia riscos psicossociais no PGR. Em 24/09/2026 o ministro André Mendonça, na ADPF 1316 (também ADPFs 1333 e 1340), prorrogou por mais 90 dias a suspensão das multas dos itens 1.5.3.1.4, 1.5.3.2.1, 1.5.4.4.2.1, 1.5.4.4.2.2 e 1.5.4.4.5.3. Contados de 24/09, os 90 dias se encerram em **23/12/2026**. O despacho não escreve essa data no calendário. O texto diz “se encerram em 23 de dezembro de 2026”.

Em 14/10/2026 o relator suspendeu por 60 dias o andamento dessas ações para a Sejan da AGU. Essa pausa do processo não amplia a suspensão das multas. Até 10/12/2026 não há despacho novo prorrogando as sanções. Não diga que as multas já voltaram. O dever de gerenciar continua.

O selo do topo separa as duas coisas: a norma está em vigor desde 26/05/2026 e as multas desses cinco itens seguem suspensas até 23/12/2026. A mesma conta está no hero, no FAQ, no JSON-LD e na seção da norma.

### Hub — joao.abitante.net

Repositório `joaoabitante/abitanteventures`. `sites.html` e `llms.txt` listam 14 itens. A Matriz de Risco PLD/FT (`kyc.contbit.tax`) entra depois do Parcelamento Federal. A home já a mostrava. Os textos da Elisão, do verificador, do MEI e da NR-1 repetem os fatos desta página. O `sitemap.xml` marca 10/12/2026.

## O que ficou quieto de propósito

Não atualize estes sites só porque os outros andaram, salvo pedido explícito:

- Parcelamento Federal (`parcelamento.contbit.tax`): a SELIC entra pelo bot do Banco Central.
- Prêmio Cripto, Mundo da Elisão Fiscal, ContBit, App ContBit (a página pública segue como demonstração v0.9), Copa 2026 (encerrada em 19/07/2026) e Abitante de Pallet.
- Índigo Nexus (`indigo.nexus`): fora do escopo desta rodada. A ficha no diretório continua “App 2.4.0 (02/11/2026)”.

## Como não perder o fio

Cada repositório tem o seu `AGENTS.md`. Ele manda ler o `README.md` e o `CHANGELOG.md` antes de editar. Este arquivo é o panorama. Se o clone for só de um produto, o `AGENTS.md` desse produto traz o fato que não pode regredir e aponta para cá: `https://github.com/joaoabitante/abitanteventures/blob/main/CONTEXTO.md`.

Quando um número oficial mudar de novo, atualize o código, o `CHANGELOG.md`, os quatro lugares do portfólio e este arquivo na mesma entrega. Não deixe o contexto dizer uma alíquota e o site outra.
