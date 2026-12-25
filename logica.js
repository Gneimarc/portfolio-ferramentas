// Funções puras das três ferramentas (usadas nas páginas e nos testes).
function compararMercado(lojas, quantidades, deslocamentos){
  const completas=[], incompletas=[];
  for(const loja of lojas){
    const faltam=Object.keys(quantidades).filter(id=>quantidades[id]>0 && !(id in loja.precos));
    if(faltam.length){ incompletas.push({loja,faltam}); continue; }
    const lista=Object.entries(quantidades).reduce((s,[id,q])=>s+q*(loja.precos[id]||0),0);
    const desloc=Number(deslocamentos[loja.id]||0);
    completas.push({loja,lista,desloc,total:lista+desloc});
  }
  completas.sort((a,b)=>a.total-b.total);
  return {completas,incompletas};
}
function avaliarCorrida(o, custoKm, metaHora){
  const km=o.kmEmbarque+o.kmDestino, min=o.minEmbarque+o.minDestino;
  const custos=km*custoKm+(o.pedagios||0);
  const sobra=o.repasse-custos;
  const porHora=min>0?sobra/(min/60):0;
  const repasseMinimo=custos+metaHora*(min/60);
  return {km,min,custos,sobra,porHora,repasseMinimo,atingeMeta:porHora>=metaHora};
}
function servicosDoDia(dados, dataISO){
  const [a,m,d]=dataISO.split('-').map(Number);
  const dow=(new Date(Date.UTC(a,m-1,d)).getUTCDay()+6)%7; // 0=segunda
  const ativos=Object.entries(dados.calendario).filter(([,dias])=>dias[dow]).map(([s])=>s);
  const exc=dados.excecoes[dataISO]||{};
  for(const [s,tipo] of Object.entries(exc)){
    if(tipo===1 && !ativos.includes(s)) ativos.push(s);
    if(tipo===2){ const i=ativos.indexOf(s); if(i>=0) ativos.splice(i,1); }
  }
  return ativos;
}
function ultimasPartidas(dados, pontoId, dataISO, horaHHMM){
  const ponto=dados.pontos.find(p=>p.id===pontoId);
  if(!ponto) return {erro:'ponto não encontrado no recorte'};
  const servicos=servicosDoDia(dados,dataISO);
  const [h,mi]=horaHHMM.split(':').map(Number); const agora=h*60+mi;
  const todas=[...new Set(servicos.flatMap(s=>ponto.partidas[s]||[]))].sort();
  const restantes=todas.map(t=>{const [hh,mm]=t.split(':').map(Number);return {hora:t,minutos:hh*60+mm,restam:hh*60+mm-agora};})
    .filter(p=>p.restam>=0);
  return {servicos,todas,restantes,ultimas:restantes.slice(-3),jaPassaram:todas.length>0&&restantes.length===0};
}
if(typeof module!=='undefined') module.exports={compararMercado,avaliarCorrida,servicosDoDia,ultimasPartidas};
