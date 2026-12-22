export default async function(ctx,root){
const{db,F,env,user,toast}=ctx;
const R={minDelivery:30,taxa:7,freteGratisAcima:80,maxUnid:10,maxAdic:3},CUP={BRAVA10:10},AD=[["bacon","Bacon Extra",5],["cheddar","Cheddar",4],["ovo","Ovo",3]];
const PR=[["p1","Hambúrgueres","🍔","Brava Clássico","Pão brioche, blend 180g, queijo prato e molho da casa",32,0],["p2","Hambúrgueres","🥓","Brava Duplo Bacon","2 blends 180g, cheddar e bacon",42,1],["p3","Hambúrgueres","🧀","Brava Cheddar Melt","Blend 180g, cheddar cremoso e cebola caramelizada",36,0],["p4","Combos","🍟","Combo Clássico","Brava Clássico, batata e refrigerante",45,0],["p5","Bebidas","🥤","Refrigerante lata","350 ml",6,0],["p6","Bebidas","🧃","Suco natural","400 ml",9,0],["p7","Sobremesas","🍫","Brownie","Brownie de chocolate",14,0]];
const MSG={s1:"Item adicionado ao carrinho com sucesso!",e1:"Seu carrinho está vazio. Adicione ao menos um item para continuar.",e2:"Você pode pedir no máximo 10 unidades de cada produto.",a1:"Cada lanche aceita no máximo 3 adicionais.",ps:"Pedido realizado com sucesso! Acompanhe o preparo pelo código gerado.",pe1:"O valor mínimo dos itens para entrega (delivery) é de R$ 30,00.",pe2:"Informe o endereço completo para pedidos com entrega (delivery).",pa1:"Cupom inválido ou expirado. Verifique o código digitado.",pg:"Selecione a forma de pagamento.",s3:"Lista de pedidos atualizada com sucesso.",e3:"Não foi possível carregar seus pedidos no momento. Tente novamente.",a2:"Você ainda não possui pedidos para o filtro selecionado.",a3:"Alguns itens deste pedido estão esgotados e não foram adicionados ao carrinho.",s4:"Os itens do pedido foram adicionados ao seu carrinho com sucesso!",p_s:"Perfil de usuário cadastrado com sucesso!",p_e4:"Este e-mail já está cadastrado. Informe um e-mail diferente.",p_e5:"Preencha todos os campos obrigatórios antes de salvar o perfil.",p_e6:"Acesso negado para o seu perfil de usuário.",p_doc:"CPF/CNPJ inválido. Confira o número informado.",p_inv:"E-mail ou telefone inválido. Confira os dados informados.",p_ed:"Perfil de usuário atualizado com sucesso!",p_in:"Usuário inativado com sucesso.",p_me:"Você não pode inativar o seu próprio usuário.",p_ne:"Não foi possível criar o acesso deste usuário. Tente novamente."};
const $=s=>root.querySelector(s),brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let pg="menu",cat="Todos",q="",cart=[],sel={},co=nv(),ped=null,ord=[],fo="Todos",bq="",det=null,unO=null,errO=false,area="cliente",perfil=null,pf=nf(),pu=[],unP=null;
const DEF={cliente:"menu",empresa:"dashboard"},AREA={cliente:["menu","checkout","orders","done"],empresa:["dashboard","produtos","usuarios"]};
function nf(){return{tipo:"Cliente",nome:"",email:"",tel:"",doc:"",status:"Ativo",end:"",edit:null}}
function nv(){return{tipo:"delivery",end:"",cupom:"",obs:"",pag:""}}
const sub=()=>Math.round(cart.reduce((t,i)=>t+(i.preco+i.ads.reduce((x,a)=>x+a[2],0))*i.q,0)*100)/100,qtd=()=>cart.reduce((t,i)=>t+i.q,0);
const calc=()=>{const s=sub(),d=co.cupom?Math.round(s*CUP[co.cupom])/100:0,l=s-d,del=co.tipo=="delivery",taxa=del&&l<=R.freteGratisAcima?R.taxa:0;return{s,d,del,taxa,t:Math.round((l+taxa)*100)/100}};
function frame(){const E=area=="empresa";root.innerHTML=`<header class=bb><b>🍔 Brava Burger</b><span class=sp></span><small>${esc(perfil?.nome||user.email)}${perfil?" · "+perfil.perfil:""}</small>${ctx.isAdmin?`<button class=gh data-a=area>Ver como: ${E?"Empresa":"Cliente"} ⇄</button>`:""}${E?`<button class=gh data-a=go data-p=dashboard>Dashboard</button><button class=gh data-a=go data-p=produtos>Produtos</button><button class=gh data-a=go data-p=usuarios>Usuários</button>`:`<button class=gh id=nc data-a=home>Cardápio</button><button class=gh id=no data-a=orders>Meus Pedidos</button><button data-a=home>🛒 Carrinho (<span id=cn>0</span>)</button>`}<button class=gh data-a=out>Sair</button></header><main class=bbm id=pg></main><footer class=bbf>Brava Burger · Hamburgueria Artesanal · v${ctx.version}</footer>`;show()}
function show(){unO?.();unO=null;unP?.();unP=null;
if(!AREA[area].includes(pg)){if(pg!="done"&&AREA[area=="empresa"?"cliente":"empresa"].includes(pg))toast(MSG.p_e6,"err");pg=DEF[area]}
if(pg=="done"&&!ped)pg=DEF[area];
if(location.hash.slice(1)!=pg)history.replaceState(null,"","#"+pg);
({menu,checkout,done,orders,dashboard,produtos,usuarios})[pg]();const b=$("#cn");if(b)b.textContent=qtd();
root.querySelectorAll("[data-p]").forEach(x=>x.classList.toggle("on",x.dataset.p==pg));[["#nc","menu"],["#no","orders"]].forEach(([i,p])=>$(i)?.classList.toggle("on",pg==p))}
function menu(){$("#pg").innerHTML=`<div class=chips>${["Todos","Hambúrgueres","Combos","Bebidas","Sobremesas"].map(c=>`<button class="chip ${c==cat?"on":""}" data-a=cat data-c="${c}">${c}</button>`).join("")}</div><input id=bs class=bs placeholder="🔍 Buscar produto por nome" value="${esc(q)}"><div class=lay><section id=lista class=grid></section><aside id=resumo class=panel></aside></div>`;lista();resumo()}
function lista(){$("#lista").innerHTML=PR.filter(p=>(cat=="Todos"||p[1]==cat)&&p[3].toLowerCase().includes(q.toLowerCase())).map(p=>{const[id,c,ic,nome,desc,preco,esg]=p,s=sel[id]||(sel[id]={q:1,a:[]}),x=esg?"disabled":"";
return`<div class="pc ${esg?"off":""}" data-id=${id}><span class=ic>${ic}</span><b>${nome}</b> ${esg?"<span class=tag>ESGOTADO</span>":""}<p>${desc}</p><span class=pr>${brl(preco)}</span>${c=="Hambúrgueres"?`<div class=ad><small>Adicionais pagos (máx. ${R.maxAdic}):</small>${AD.map(a=>`<label><input type=checkbox data-a=ad value=${a[0]} ${s.a.includes(a[0])?"checked":""} ${x}>${a[1]} (+${brl(a[2])})</label>`).join("")}</div>`:""}<div class=row><button class=gh data-a=dec ${x}>−</button><b>${esg?0:s.q}</b><button class=gh data-a=inc ${x}>+</button><button data-a=add ${x}>${esg?"Indisponível":"+ Adicionar"}</button></div></div>`}).join("")||"<p>Nenhum produto encontrado.</p>"}
function resumo(){$("#resumo").innerHTML=`<h3>Seu carrinho</h3>${cart.map((i,n)=>`<div class=row>${i.q}x ${esc(i.nome)}${i.ads.length?" (+"+i.ads.map(a=>a[1]).join(", ")+")":""} — ${brl((i.preco+i.ads.reduce((x,a)=>x+a[2],0))*i.q)} <button class=gh data-a=rm data-n=${n}>✕</button></div>`).join("")||"<p>Vazio. Escolha um item no cardápio.</p>"}<h3>Subtotal: ${brl(sub())}</h3><button data-a=next>Avançar para Finalizar Pedido »</button>`;const b=$("#cn");if(b)b.textContent=qtd()}
function checkout(){if(!cart.length){pg="menu";return show()}
$("#pg").innerHTML=`<div class="panel ck"><h2>Finalizar Pedido</h2><div><button class=gh data-a=home>« Ir ao cardápio</button></div><b>Tipo de recebimento *</b><label><input type=radio name=tipo value=delivery ${co.tipo=="delivery"?"checked":""}>Entrega (Delivery)</label><label><input type=radio name=tipo value=retirada ${co.tipo!="delivery"?"checked":""}>Retirada no Balcão</label>
<div id=ende ${co.tipo=="delivery"?"":"hidden"}><b>Endereço de entrega *</b><input type=text id=end maxlength=150 placeholder="Rua, Número - Bairro" value="${esc(co.end)}"></div>
<b>Cupom de desconto</b><div class=row><input id=cup maxlength=20 placeholder="Digite o código" value="${co.cupom}" ${co.cupom?"disabled":""}><button data-a=cup>${co.cupom?"Remover":"Aplicar"}</button></div>
<b>Observações do pedido</b><textarea id=obs maxlength=200 placeholder="Ex.: Sem cebola, carne ao ponto... (máx. 200 caracteres)">${esc(co.obs)}</textarea>
<b>Forma de pagamento *</b><select id=pag><option value="">Selecione</option>${["PIX Online","Cartão na Entrega/Balcão"].map(x=>`<option ${co.pag==x?"selected":""}>${x}</option>`).join("")}</select><div id=tt class=tot></div><div class=row><button class=gh data-a=home>« Ir ao cardápio</button><button data-a=conf>Confirmar Pedido</button></div></div>`;tot()}
function tot(){const c=calc();$("#tt").innerHTML=`Subtotal: ${brl(c.s)} · Desconto: -${brl(c.d)} · Taxa de entrega: ${brl(c.taxa)}${c.del&&!c.taxa?" (frete grátis)":""}<br><b style="font-size:20px">Total a pagar: ${brl(c.t)}</b>`}
function done(){$("#pg").innerHTML=`<div class="panel ck"><h2>✅ Pedido recebido!</h2><p>${MSG.ps}</p><p>Código do pedido: <b>${ped.cod}</b><br>Total: <b>${brl(ped.t)}</b> · ${ped.tipo=="delivery"?"Entrega":"Retirada no balcão"}</p><button data-a=orders>Acompanhar em Meus Pedidos</button> <button class=gh data-a=home>Fazer novo pedido</button></div>`}
const dg=s=>String(s).replace(/\D/g,"");
const mk=(v,t)=>{v=dg(v);if(t=="Cliente"){v=v.slice(0,11);return v.replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d{1,2})$/,"$1-$2")}v=v.slice(0,14);return v.replace(/(\d{2})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1/$2").replace(/(\d{4})(\d{1,2})$/,"$1-$2")};
const tm=v=>{v=dg(v).slice(0,11);return v.length>6?v.replace(/(\d{2})(\d{4,5})(\d{1,4})/,"($1) $2-$3"):v.length>2?v.replace(/(\d{2})(\d+)/,"($1) $2"):v};
const okCPF=v=>{v=dg(v);if(v.length!=11||/^(\d)\1+$/.test(v))return false;for(const n of[9,10]){let s=0;for(let i=0;i<n;i++)s+=v[i]*(n+1-i);if((s*10%11)%10!=+v[n])return false}return true};
const okCNPJ=v=>{v=dg(v);if(v.length!=14||/^(\d)\1+$/.test(v))return false;for(const n of[12,13]){let s=0,p=n-7;for(let i=0;i<n;i++){s+=v[i]*p--;if(p<2)p=9}if((s%11<2?0:11-s%11)!=+v[n])return false}return true};
const soon=(t,u)=>$("#pg").innerHTML=`<div class="panel ck"><h2>${t}</h2><p>Tela da Aula 05 (${u}) — ainda não desenvolvida.</p></div>`;
function dashboard(){soon("Dashboard","HU_005")}function produtos(){soon("Cadastro de Produtos","HU_006")}
async function criaAcesso(email){const{initializeApp,deleteApp}=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),A=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js");
const ap=initializeApp(ctx.auth.app.options,"sec"+Date.now()),au=A.getAuth(ap);
try{await A.createUserWithEmailAndPassword(au,email,crypto.randomUUID()+"Aa1!");await A.sendPasswordResetEmail(au,email)}catch(x){if(x.code!="auth/email-already-in-use")throw x}finally{await A.signOut(au).catch(()=>{});await deleteApp(ap)}}
function usuarios(){const f=pf,C=f.tipo=="Cliente";$("#pg").innerHTML=`<h2>Cadastro de Perfil de Usuário</h2><div class="panel ck"><b>[1] Tipo de Perfil *</b><div><label><input type=radio name=pt value=Cliente ${C?"checked":""}>Cliente</label> <label><input type=radio name=pt value=Empresa ${C?"":"checked"}>Empresa</label></div>
<b>[2] Nome Completo / Razão Social *</b><input type=text id=pn maxlength=100 value="${esc(f.nome)}">
<b>[3] E-mail de Acesso *</b><input type=text id=pe maxlength=80 placeholder="usuario@dominio.com" value="${esc(f.email)}" ${f.edit?"disabled":""}>
<b>[4] Telefone / WhatsApp *</b><input type=text id=pp maxlength=15 placeholder="(00) 00000-0000" value="${esc(f.tel)}">
<b>[5] ${C?"CPF":"CNPJ"} *</b><input type=text id=pd maxlength=18 placeholder="${C?"000.000.000-00":"00.000.000/0000-00"}" value="${esc(f.doc)}">
<b>[6] Status *</b><select id=ps><option ${f.status=="Ativo"?"selected":""}>Ativo</option><option ${f.status=="Inativo"?"selected":""}>Inativo</option></select>
<b>[7] ${C?"Endereço":"Cargo"}</b><input type=text id=pa maxlength=120 value="${esc(f.end)}">
<div class=row><button data-a=psv>[8] Salvar Perfil</button><button class=gh data-a=pcl>[9] Limpar Campos</button></div></div>
<h3>[10] Usuários cadastrados</h3><div class=panel style="overflow:auto"><table class=tb><thead><tr><th>Nome / Razão Social<th>E-mail<th>Perfil<th>Status<th>Ação</tr></thead><tbody id=pl></tbody></table></div>`;
unP=F.onSnapshot(F.collection(db,"ambientes",env,"perfis"),s=>{pu=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>a.nome.localeCompare(b.nome));tbl()},()=>{$("#pl").innerHTML="<tr><td colspan=5>"+MSG.e3+"</tr>"})}
function tbl(){$("#pl").innerHTML=pu.map(u=>`<tr><td>${esc(u.nome)}<td>${esc(u.email)}<td>${esc(u.perfil)}<td>${esc(u.status)}<td><button class=gh data-a=ped data-e="${esc(u.id)}">Editar</button> <button class=gh data-a=pin data-e="${esc(u.id)}">${u.status=="Ativo"?"Inativar":"Reativar"}</button></tr>`).join("")||"<tr><td colspan=5>Nenhum usuário cadastrado.</tr>"}
const SN=x=>({"Recebido":"Recebido pela loja","Entregue":"Entregue ao cliente"}[x]||x);
const ST={"Recebido pela loja":"#2563eb","Em Preparo":"#e8590c","Pronto":"#7c3aed","Saiu para Entrega":"#0891b2","Entregue ao cliente":"#15803d","Cancelado":"#b91c1c"};
const dt=d=>d?d.toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).replace(",",""):"—";
const pq=()=>F.query(F.collection(db,"ambientes",env,"pedidos"),F.where("por","==",user.email));
const setO=s=>{ord=s.docs.map(d=>{const x=d.data({serverTimestamps:"estimate"});return{id:d.id,...x,status:SN(x.status)}}).sort((a,b)=>(b.em?.seconds||0)-(a.em?.seconds||0));errO=false;lo()};
function orders(){$("#pg").innerHTML=`<h2>Meus Pedidos</h2><div class="panel row"><label>Status <select id=fs>${["Todos","Recebido pela loja","Em Preparo","Pronto","Saiu para Entrega","Entregue ao cliente","Cancelado"].map(x=>`<option ${x==fo?"selected":""}>${x}</option>`).join("")}</select></label><label>Nº do pedido <input id=fn maxlength=7 size=9 placeholder="#000000" value="${esc(bq)}"></label><button data-a=refresh>Atualizar</button><button class=gh data-a=home>« Ir ao cardápio</button><b id=cnt></b></div><div id=ol></div>`;
unO=F.onSnapshot(pq(),setO,()=>{errO=true;lo()});lo()}
function lo(){const el=$("#ol");if(!el)return;if(errO){el.innerHTML=`<div class=panel>${MSG.e3}</div>`;$("#cnt").textContent="";return}
const t=bq.replace("#","").toUpperCase(),L=ord.filter(o=>(fo=="Todos"||o.status==fo)&&(!t||String(o.codigo).replace("#","").toUpperCase().includes(t)));$("#cnt").textContent=L.length+" pedido(s)";
el.innerHTML=L.map(o=>`<div class="panel oc" data-oid=${o.id}><div class=row><b>${esc(o.codigo)}</b><span>${dt(o.em?.toDate?.())}</span><span class=bd style="background:${ST[o.status]||"#555"}">${esc((o.status||"").toUpperCase())}</span></div><div class=row><span>${o.tipo=="delivery"?"Entrega (Delivery)":"Retirada no Balcão"}</span><span>${esc(o.pagamento)}</span><b>${brl(o.total)}</b></div><p>${o.itens.map(i=>`${i.q}x ${esc(i.nome)}${i.adicionais?.length?" (+"+i.adicionais.map(esc).join(", ")+")":""}`).join("; ")}</p><div class=row><button class=gh data-a=det>${det==o.id?"Ocultar Detalhes":"Ver Detalhes"}</button><button data-a=rep>Repetir Pedido</button></div>${det==o.id?`<div class=tot>Subtotal: ${brl(o.subtotal)}<br>Desconto${o.cupom?" ("+esc(o.cupom)+")":""}: -${brl(o.desconto)}<br>Taxa de entrega: ${brl(o.taxa)}<br>${o.endereco?"Endereço: "+esc(o.endereco)+"<br>":""}Pagamento: ${esc(o.pagamento)}${o.obs?"<br>Obs.: "+esc(o.obs):""}<br><b>Total: ${brl(o.total)}</b></div>`:""}</div>`).join("")||`<div class=panel>${MSG.a2}</div>`}
root.addEventListener("click",async e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,id=b.closest("[data-id]")?.dataset.id,oid=b.closest("[data-oid]")?.dataset.oid,s=sel[id];
try{
if(a=="out")return ctx.logout();
if(a=="go"){pg=b.dataset.p;return show()}
if(a=="area"){area=area=="empresa"?"cliente":"empresa";pg=DEF[area];return frame()}
if(a=="pcl"){pf=nf();return usuarios()}
if(a=="ped"){const u=pu.find(x=>x.id==b.dataset.e);pf={tipo:u.perfil,nome:u.nome,email:u.email,tel:u.telefone,doc:u.documento,status:u.status,end:u.complemento||"",edit:u.id};return usuarios()}
if(a=="pin"){const u=pu.find(x=>x.id==b.dataset.e);if(u.id==user.email.toLowerCase())return toast(MSG.p_me,"warn");const n=u.status=="Ativo"?"Inativo":"Ativo";if(!confirm((n=="Inativo"?"Inativar":"Reativar")+" o usuário "+u.nome+"?"))return;await F.setDoc(F.doc(db,"ambientes",env,"perfis",u.id),{status:n,atualizadoPor:user.email,atualizadoEm:F.serverTimestamp()},{merge:true});return toast(n=="Inativo"?MSG.p_in:"Usuário reativado com sucesso.")}
if(a=="psv"){const f=pf,tp=f.tipo,email=f.email.trim().toLowerCase(),nome=f.nome.trim();
if(nome.length<3||!email||!dg(f.tel)||!dg(f.doc))return toast(MSG.p_e5,"err");
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||dg(f.tel).length!=11)return toast(MSG.p_inv,"err");
if(!(tp=="Cliente"?okCPF:okCNPJ)(f.doc))return toast(MSG.p_doc,"err");
const ref=F.doc(db,"ambientes",env,"perfis",email);
if(!f.edit&&(await F.getDoc(ref)).exists())return toast(MSG.p_e4,"err");
b.disabled=true;
if(!f.edit){try{await criaAcesso(email)}catch(x){console.error(x);b.disabled=false;return toast(MSG.p_ne,"err")}}
await F.setDoc(ref,{perfil:tp,nome,email,telefone:f.tel,documento:f.doc,status:f.status,complemento:f.end.trim(),atualizadoPor:user.email,atualizadoEm:F.serverTimestamp()},{merge:true});
try{const ug=F.doc(db,"usuarios",email);if(!(ctx.isAdmin&&(await F.getDoc(ug)).exists()))await F.setDoc(ug,{role:"cliente"})}catch{}
toast(f.edit?MSG.p_ed:MSG.p_s);pf=nf();return usuarios()}
if(a=="home"){pg="menu";return show()}
if(a=="orders"){pg="orders";return show()}
if(a=="refresh"){try{setO(await F.getDocs(pq()));toast(MSG.s3)}catch(x){errO=true;lo();toast(MSG.e3,"err")}return}
if(a=="det"){det=det==oid?null:oid;return lo()}
if(a=="rep"){const o=ord.find(x=>x.id==oid);let skip=0,add=0;for(const i of o.itens){const p=PR.find(x=>x[3]==i.nome);if(!p||p[6]){skip++;continue}const ja=cart.filter(c=>c.id==p[0]).reduce((t,c)=>t+c.q,0),n=Math.min(i.q,R.maxUnid-ja);if(n<=0){skip++;continue}cart.push({id:p[0],nome:p[3],preco:p[5],q:n,ads:AD.filter(x=>(i.adicionais||[]).includes(x[1]))});add++}
if(skip)toast(MSG.a3,"warn");else toast(MSG.s4);if(add){pg="menu";show()}return}
if(a=="cat"){cat=b.dataset.c;return menu()}
if(a=="ad"){if(b.checked&&s.a.length>=R.maxAdic){e.preventDefault();return toast(MSG.a1,"warn")}s.a=b.checked?[...s.a,b.value]:s.a.filter(x=>x!=b.value);return}
if(a=="dec"){s.q=Math.max(1,s.q-1);return lista()}
if(a=="inc"){if(s.q>=R.maxUnid)return toast(MSG.e2,"err");s.q++;return lista()}
if(a=="add"){const p=PR.find(x=>x[0]==id),ja=cart.filter(i=>i.id==id).reduce((t,i)=>t+i.q,0);if(ja+s.q>R.maxUnid)return toast(MSG.e2,"err");cart.push({id,nome:p[3],preco:p[5],q:s.q,ads:AD.filter(x=>s.a.includes(x[0]))});sel[id]={q:1,a:[]};toast(MSG.s1);resumo();return lista()}
if(a=="rm"){cart.splice(+b.dataset.n,1);return resumo()}
if(a=="next"){if(!cart.length)return toast(MSG.e1,"err");pg="checkout";return show()}
if(a=="cup"){if(co.cupom){co.cupom="";return checkout()}const k=$("#cup").value.trim().toUpperCase();if(!CUP[k])return toast(MSG.pa1,"warn");co.cupom=k;return checkout()}
if(a=="conf"){const c=calc();co.end=$("#end").value.trim();
if(c.del&&c.s<R.minDelivery)return toast(MSG.pe1,"err");if(c.del&&!co.end)return toast(MSG.pe2,"err");if(!co.pag)return toast(MSG.pg,"err");
b.disabled=true;const dados={tipo:co.tipo,endereco:c.del?co.end:"",cupom:co.cupom,obs:co.obs,pagamento:co.pag,itens:cart.map(i=>({nome:i.nome,q:i.q,preco:i.preco,adicionais:i.ads.map(x=>x[1])})),subtotal:c.s,desconto:c.d,taxa:c.taxa,total:c.t,status:"Recebido pela loja",por:user.email,versao:ctx.version,em:F.serverTimestamp()};
const cod=await F.runTransaction(db,async t=>{const cr=F.doc(db,"ambientes",env,"contadores","pedidos"),sn=await t.get(cr),n=(sn.exists()?sn.data().n:0)+1,k="#"+String(n).padStart(6,"0");t.set(cr,{n});t.set(F.doc(F.collection(db,"ambientes",env,"pedidos")),{...dados,codigo:k,numero:n});return k});
ped={cod,t:c.t,tipo:co.tipo};cart=[];co=nv();pg="done";return show()}
}catch(x){console.error(x);toast("Não foi possível concluir. Tente novamente.","err");b.disabled=false}});
root.addEventListener("change",e=>{const t=e.target;if(t.name=="tipo"){co.tipo=t.value;$("#ende").hidden=t.value!="delivery";tot()}if(t.id=="pag")co.pag=t.value;if(t.name=="pt"){pf.tipo=t.value;pf.doc=mk(pf.doc,pf.tipo);usuarios()}if(t.id=="ps")pf.status=t.value;if(t.id=="fs"){fo=t.value;lo()}});
root.addEventListener("input",e=>{const t=e.target;if(t.id=="bs"){q=t.value;lista()}if(t.id=="fn"){const v=t.value.replace(/[^0-9a-zA-Z]/g,"").slice(0,6);t.value=v?"#"+v:"";bq=t.value;lo()}if(t.id=="end")co.end=t.value;if(t.id=="pn")pf.nome=t.value;if(t.id=="pe")pf.email=t.value;if(t.id=="pa")pf.end=t.value;if(t.id=="pp")t.value=pf.tel=tm(t.value);if(t.id=="pd")t.value=pf.doc=mk(t.value,pf.tipo);if(t.id=="obs")co.obs=t.value});
try{perfil=(await F.getDoc(F.doc(db,"ambientes",env,"perfis",user.email.toLowerCase()))).data()||null}catch{}
if(perfil?.status=="Inativo"&&!ctx.isAdmin){root.innerHTML=`<div class=card>${MSG.p_e6}<p><button id=so>Sair</button></p></div>`;$("#so").onclick=ctx.logout;return}
area=perfil?.perfil=="Empresa"?"empresa":"cliente";pg=location.hash.slice(1)||DEF[area];
window.addEventListener("hashchange",()=>{pg=location.hash.slice(1)||DEF[area];show()});frame()}
