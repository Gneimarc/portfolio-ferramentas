# Portfólio de dados — Glaube Carneiro

Três ferramentas estáticas que resolvem problemas reais, em português do Brasil,
sem cadastro, sem login, sem chave e sem API ao vivo. Cada cartão da página
inicial abre uma demo com o botão **“Testar com exemplo”** e resultado em
menos de 60 segundos pelo celular.

## Demos

- [Página inicial](https://gneimarc.github.io/portfolio-ferramentas/)
- [Mercado com deslocamento](https://gneimarc.github.io/portfolio-ferramentas/mercado.html) — onde a lista sai mais barata contando ida e volta.
- [Corrida A ou B?](https://gneimarc.github.io/portfolio-ferramentas/corrida.html) — qual oferta compensa depois de buscar o passageiro.
- [Último ônibus](https://gneimarc.github.io/portfolio-ferramentas/onibus.html) — última saída da linha 010 no ponto escolhido.

## Como rodar

Abra `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Testes (Node 18+):

```bash
node --test tests/testes.test.js
```

Publicado no GitHub Pages: https://gneimarc.github.io/portfolio-ferramentas/
(site estático, sem build).

## Fontes e limites

1. **Mercado** — Portal de Dados Abertos de Curitiba, base Clique Economia,
   cotações de 18/12/2026, acessada em 25/12/2026:
   https://mid-dadosabertos.curitiba.pr.gov.br/CliqueEconomia/2026-12-18_Clique_Economia_-_Cotacoes_-_Base_de_Dados.csv
   Recorte embutido em `dados/mercado.json`: arroz polido 1 kg (111117),
   feijão carioca 1 kg (111149) e leite integral 1 L (111162), preço regular,
   14 unidades (13 com cesta completa; Super Muffato sem arroz no recorte).
   Cotação observada na data, não preço nem estoque de hoje. Loja com cesta
   incompleta não entra na classificação e faltante nunca é somado como zero.
   Atribuição conforme https://dadosabertos.curitiba.pr.gov.br/conteudo/regras-de-utilizacao/14 :
   o Portal de Dados Abertos de Curitiba e o órgão ou entidade de onde foram
   acessados os dados não garantem sua autenticidade, qualidade, integridade e
   atualidade após terem sido disponibilizados para uso secundário.
2. **Corrida** — exemplo claramente fictício, cálculo local. A sobra é repasse
   menos os custos informados, não lucro líquido. Sem integração com apps.
3. **Ônibus** — GTFS comunitário de Curitiba
   (https://github.com/benaytms/urbs-gtfs), versão 1.0 do feed, vigência
   09/12/2026 a 16/12/2026, fixada em `dados/onibus.json`. Amostra datada,
   não é tempo real e não deve ser extrapolada. Só 3 pontos da linha 010 têm
   horário de partida no arquivo (121012, 141010 e 190176); um horário
   espúrio 00:00 foi removido do recorte. Calendário, exceções de feriado e
   horários após meia-noite (25:xx) são tratados pela lógica. Consulta
   oficial: https://www.urbs.curitiba.pr.gov.br/horario-de-onibus

Nenhum resultado, usuário ou economia comprovada é alegado: as ferramentas
calculam com os dados e custos que a pessoa informa.
