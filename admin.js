export default function(ctx,root){
const{db,F,versions:V,user}=ctx,P={},H={},$=s=>root.querySelector(s),last=V.at(-1).v;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const nome={dev:"DEV · Desenvolvimento",hml:"HML · Homologação",prod:"PROD · Produção"},cor={dev:"#e67e22",hml:"#b7791f",prod:"#2e9d57"};
root.innerHTML=`<header style="background:#241a12;display:flex;gap:12px;flex-wrap:wrap;align-items:center"><b>⚙ Painel do Desenvolvedor</b><span style="flex:1"></span>${["dev","hml","prod"].map(e=>`<a style="color:#fff" href="../${e}/">${e.toUpperCase()} ↗</a>`).join(" ")}<button id=so>Sair</button></header><main><div id=amb class=flow></div><div class=card style="max-width:none"><h3>Versões enviadas ao GitHub</h3>${[...V].reverse().map(x=>`<p><b>v${x.v}</b> (${x.data}) — ${esc(x.nota)}</p>`).join("")}</div><div class=card style="max-width:none"><h3>Histórico de publicações</h3><div id=hist></div></div><div class=card style="max-width:none"><h3>Usuários</h3><p>Crie o login em Firebase › Authentication e libere o perfil aqui. O cliente só acessa HML e PROD.</p><div class=row><input id=ue type=email placeholder="e-mail"><select id=ur><option>analista</option><option>cliente</option></select><button data-a=usr>Salvar perfil</button></div></div><div class=card style="max-width:none"><h3>Pedidos (alterar status para testes)</h3><select id=oe><option>dev</option><option>hml</option><option>prod</option></select><div id=op></div></div></main>`;
$("#so").onclick=ctx.logout;
const btn=(e,from,t)=>`<button data-a=pm data-e=${e} ${from&&from!=P[e]?"":"disabled"}>${t}${from?` (v${from})`:""}</button>`;
const draw=()=>{$("#amb").innerHTML=["dev","hml","prod"].map(e=>{const v=e=="dev"?last:P[e];return`<div class=card style="border-top:6px solid ${cor[e]};max-width:none"><h3>${nome[e]}</h3><p style="font-size:22px"><b>${v?"v"+v:"sem versão"}</b></p><p>${e=="dev"?"Última versão enviada ao GitHub.":P[e+"_by"]?"Publicado por "+esc(P[e+"_by"]):"Aguardando promoção."}</p>${e=="hml"?btn("hml",last,"Promover DEV → HML"):e=="prod"?btn("prod",P.hml,"Promover HML → PROD"):""}${e!="dev"?`<div class=row><select id=rb_${e}>${V.map(x=>`<option>${x.v}</option>`).join("")}</select><button data-a=rb data-e=${e}>Definir versão</button></div>`:""}</div>`}).join("")};
const dh=()=>{const a=Object.values(H).flat().sort((x,y)=>(y.em?.seconds||9e9)-(x.em?.seconds||9e9));$("#hist").innerHTML=a.map(h=>`<p>${h.em?h.em.toDate().toLocaleString("pt-BR"):"agora"} — <b>${h.e.toUpperCase()}</b> v${h.versao} (${esc(h.acao)}) · ${esc(h.por)}</p>`).join("")||"<p>Nada ainda.</p>"};
draw();
for(const e of["hml","prod"]){F.onSnapshot(F.doc(db,"ambientes",e),s=>{const d=s.data()||{};P[e]=d.versao;P[e+"_by"]=d.atualizadoPor;draw()});
F.onSnapshot(F.query(F.collection(db,"ambientes",e,"historico"),F.orderBy("em","desc"),F.limit(6)),s=>{H[e]=s.docs.map(d=>({e,...d.data()}));dh()},()=>{})}
async function pub(e,v,acao){if(!confirm(`Publicar v${v} em ${e.toUpperCase()}? Quem já está no site verá um aviso para atualizar.`))return;
await F.setDoc(F.doc(db,"ambientes",e),{versao:v,atualizadoPor:user.email,atualizadoEm:F.serverTimestamp()});
await F.addDoc(F.collection(db,"ambientes",e,"historico"),{versao:v,acao,por:user.email,em:F.serverTimestamp()});ctx.toast(`v${v} publicada em ${e.toUpperCase()}.`)}
root.addEventListener("click",async x=>{const b=x.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,e=b.dataset.e;
try{if(a=="pm")await pub(e,e=="hml"?last:P.hml,e=="hml"?"promoção de DEV":"promoção de HML");
if(a=="rb")await pub(e,$("#rb_"+e).value,"definida manualmente");
if(a=="usr"){const m=$("#ue").value.trim().toLowerCase();if(!m)return;await F.setDoc(F.doc(db,"usuarios",m),{role:$("#ur").value});ctx.toast("Perfil salvo.")}}
catch(err){console.error(err);ctx.toast("Erro: "+(err.code||err.message),"err")}})
const ST=["Recebido pela loja","Em Preparo","Pronto","Saiu para Entrega","Entregue ao cliente","Cancelado"],SN=x=>({"Recebido":"Recebido pela loja","Entregue":"Entregue ao cliente"}[x]||x);let unO;
const lop=()=>{unO?.();unO=F.onSnapshot(F.query(F.collection(db,"ambientes",$("#oe").value,"pedidos"),F.orderBy("em","desc"),F.limit(10)),s=>{$("#op").innerHTML=s.docs.map(d=>{const o=d.data();return`<p>${esc(o.codigo)} · ${esc(o.por)} · ${(o.total||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})} <select data-o=${d.id}>${ST.map(x=>`<option ${x==SN(o.status)?"selected":""}>${x}</option>`).join("")}</select></p>`}).join("")||"<p>Sem pedidos.</p>"},()=>{$("#op").textContent="Sem acesso."})};
$("#oe").onchange=lop;lop();
root.addEventListener("change",async x=>{const t=x.target;if(!t.dataset.o)return;try{await F.updateDoc(F.doc(db,"ambientes",$("#oe").value,"pedidos",t.dataset.o),{status:t.value});ctx.toast("Status atualizado.")}catch{ctx.toast("Erro ao atualizar.","err")}});
}
