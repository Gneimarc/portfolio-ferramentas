const {test}=require('node:test'); const assert=require('node:assert');
const {compararMercado,avaliarCorrida,ultimasPartidas,servicosDoDia}=require('../logica.js');
const MERCADO=require('../dados/mercado.json'); const ONIBUS=require('../dados/onibus.json');
test('cesta incompleta fica fora da classificação, faltante nunca é zero',()=>{
 const q={'111117':1,'111149':1,'111162':1};
 const r=compararMercado(MERCADO.lojas,q,{});
 assert.ok(r.incompletas.some(x=>x.loja.rede==='Super Muffato'&&x.faltam.includes('111117')));
 assert.ok(!r.completas.some(x=>x.loja.rede==='Super Muffato'));
 assert.ok(r.completas.length>=10);
});
test('deslocamento muda o vencedor',()=>{
 const q={'111117':1,'111149':1,'111162':1};
 const sem=compararMercado(MERCADO.lojas,q,{});
 const id=sem.completas[0].loja.id;
 const com=compararMercado(MERCADO.lojas,q,{[id]:50});
 assert.notStrictEqual(com.completas[0].loja.id,id);
});
test('corrida com repasse abaixo da meta',()=>{
 const r=avaliarCorrida({repasse:15,kmEmbarque:4,minEmbarque:10,kmDestino:8,minDestino:20,pedagios:5},0.9,35);
 assert.strictEqual(r.atingeMeta,false);
 assert.ok(r.repasseMinimo>15);
 assert.ok(Math.abs(r.sobra-(15-12*0.9-5))<1e-9);
});
test('escolha inverte ao mudar custo por km',()=>{
 const A={repasse:34,kmEmbarque:3,minEmbarque:8,kmDestino:11,minDestino:24,pedagios:0};
 const B={repasse:18,kmEmbarque:1,minEmbarque:4,kmDestino:6,minDestino:15,pedagios:0};
 assert.ok(avaliarCorrida(A,0.5,35).porHora>avaliarCorrida(B,0.5,35).porHora);
 assert.ok(avaliarCorrida(A,2.5,35).porHora<avaliarCorrida(B,2.5,35).porHora);
});
test('saída após meia-noite (25:xx) é tratada',()=>{
 const dados={calendario:{dias_uteis:[1,1,1,1,1,0,0]},excecoes:{},
  pontos:[{id:'X',nome:'Teste',partidas:{dias_uteis:['23:40','25:10']}}]};
 const r=ultimasPartidas(dados,'X','2026-12-14','23:50'); // segunda
 assert.deepStrictEqual(r.ultimas.map(p=>p.hora),['25:10']);
 assert.strictEqual(r.ultimas[0].restam,80);
});
test('ponto 121012 em 14/12/2026 tem últimas partidas e depois acabam',()=>{
 const r=ultimasPartidas(ONIBUS,'121012','2026-12-14','22:40');
 assert.ok(r.ultimas.length>=1 && r.ultimas[r.ultimas.length-1].hora==='23:36');
 const fim=ultimasPartidas(ONIBUS,'121012','2026-12-14','23:40');
 assert.strictEqual(fim.jaPassaram,true);
});
test('exceção de feriado aplica serviço de domingo em 25/12/2026',()=>{
 assert.ok(servicosDoDia(ONIBUS,'2026-12-25').includes('domingo'));
});
