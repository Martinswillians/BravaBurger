const MSG={s1:"Item adicionado ao carrinho com sucesso!",e1:"Seu carrinho está vazio. Adicione ao menos um item para continuar.",e2:"Você pode pedir no máximo 10 unidades de cada produto.",a1:"Cada lanche aceita no máximo 3 adicionais.",ps:"Pedido realizado com sucesso! Acompanhe o preparo pelo código gerado.",pe1:"O valor mínimo dos itens para entrega (delivery) é de R$ 30,00.",pe2:"Informe o endereço completo para pedidos com entrega (delivery).",pa1:"Cupom inválido ou expirado. Verifique o código digitado.",pg:"Selecione a forma de pagamento.",s3:"Lista de pedidos atualizada com sucesso.",e3:"Não foi possível carregar seus pedidos no momento. Tente novamente.",a2:"Você ainda não possui pedidos para o filtro selecionado.",a3:"Alguns itens deste pedido estão esgotados e não foram adicionados ao carrinho.",s4:"Os itens do pedido foram adicionados ao seu carrinho com sucesso!",p_s:"Perfil salvo no banco de dados com sucesso!",p_e4:"Este e-mail já está cadastrado. Informe um e-mail diferente.",p_e5:"E-mail ou senha inválidos. Verifique seus dados.",p_br:"Preencha todos os campos obrigatórios antes de salvar o perfil.",p_rs:"Se o e-mail estiver cadastrado, enviaremos o link para redefinir a senha.",p_e6:"Acesso negado: seu perfil não tem permissão para acessar esta tela.",p_doc:"CPF deve ter 11 dígitos e CNPJ deve ter 14 dígitos.",p_e7:"Acesso negado: esta área é exclusiva para usuários com perfil Empresa.",p_s5:"Painel da empresa atualizado com sucesso.",p_s6:"Produto salvo no cardápio com sucesso!",p_e8:"Preencha todos os campos obrigatórios (SKU, Nome, Categoria e Preço) antes de salvar.",c1:"Confirma alterar o status deste produto para 'Esgotado' no cardápio?",p_pr:"O preço unitário deve ser maior que R$ 0,00.",p_dup:"Já existe um produto com este SKU neste ambiente.",p_es0:"Estoque zerado: edite o produto e informe um estoque maior que zero para disponibilizar.",p_imp:"Cardápio padrão importado com sucesso.",p_lg:"Faça login ou cadastre seu perfil para continuar com o pedido.",p_pw:"A senha deve ter no mínimo 8 caracteres.",p_perm:"Não foi possível gravar o perfil no banco. Verifique se as regras do Firestore foram publicadas.",p_inv:"E-mail ou telefone inválido. Confira os dados informados.",p_ed:"Perfil de usuário atualizado com sucesso!",p_in:"Usuário inativado com sucesso.",p_me:"Você não pode inativar o seu próprio usuário.",p_ne:"Não foi possível criar o acesso deste usuário. Tente novamente."};
const dg=s=>String(s).replace(/\D/g,"");
const mk=(v,t)=>{v=dg(v);if(t=="Cliente"){v=v.slice(0,11);return v.replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d{1,2})$/,"$1-$2")}v=v.slice(0,14);return v.replace(/(\d{2})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1.$2").replace(/(\d{3})(\d)/,"$1/$2").replace(/(\d{4})(\d{1,2})$/,"$1-$2")};
const tm=v=>{v=dg(v).slice(0,11);return v.length>6?v.replace(/(\d{2})(\d{4,5})(\d{1,4})/,"($1) $2-$3"):v.length>2?v.replace(/(\d{2})(\d+)/,"($1) $2"):v};
const okCPF=v=>{v=dg(v);if(v.length!=11||/^(\d)\1+$/.test(v))return false;for(const n of[9,10]){let s=0;for(let i=0;i<n;i++)s+=v[i]*(n+1-i);if((s*10%11)%10!=+v[n])return false}return true};
const okCNPJ=v=>{v=dg(v);if(v.length!=14||/^(\d)\1+$/.test(v))return false;for(const n of[12,13]){let s=0,p=n-7;for(let i=0;i<n;i++){s+=v[i]*p--;if(p<2)p=9}if((s%11<2?0:11-s%11)!=+v[n])return false}return true};
export const guest=true;
export function loginScreen(ctx,root,tab0){
const{A,F,auth,env,toast}=ctx,esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let tab=tab0||"login",lg={e:"",s:""},f=nf();
function nf(){return{tipo:"Cliente",nome:"",email:"",senha:"",tel:"",doc:"",status:"Ativo",end:""}}
root.innerHTML="<div id=acc></div>";const w=root.firstChild;
function draw(){const C=f.tipo=="Cliente";w.innerHTML=`<div class="card ac"><h2>🍔 Brava Burger</h2><div class=row><button class="${tab=="login"?"":"gh"}" data-t=login>Login</button><button class="${tab=="cad"?"":"gh"}" data-t=cad>Cadastrar Perfil</button></div>`+(tab=="login"?
`<b>[L1] E-mail *</b><input type=text id=xe maxlength=80 value="${esc(lg.e)}"><b>[L2] Senha *</b><input type=password id=xs maxlength=30 value="${esc(lg.s)}"><div class=row><button data-a=in>[L4] Entrar</button><a href=# data-a=rs>[L5] Esqueci minha senha</a></div>`:
`<b>[1] Tipo de Perfil *</b><div><label><input type=radio name=xt value=Cliente ${C?"checked":""}>Cliente</label> <label><input type=radio name=xt value=Empresa ${C?"":"checked"}>Empresa</label></div>
<b>[2] Nome Completo / Razão Social *</b><input type=text id=xn maxlength=100 value="${esc(f.nome)}">
<b>[3] E-mail de Acesso *</b><input type=text id=xm maxlength=80 placeholder="usuario@dominio.com" value="${esc(f.email)}">
<b>[4] Senha * (mín. 8 caracteres)</b><input type=password id=xp maxlength=30 value="${esc(f.senha)}">
<b>[5] Telefone / WhatsApp *</b><input type=text id=xf maxlength=15 placeholder="(00) 00000-0000" value="${esc(f.tel)}">
<b>[6] ${C?"CPF":"CNPJ"} *</b><input type=text id=xd maxlength=18 placeholder="${C?"000.000.000-00":"00.000.000/0000-00"}" value="${esc(f.doc)}">
<b>[7] Status *</b><select id=xs2><option ${f.status=="Ativo"?"selected":""}>Ativo</option><option ${f.status=="Inativo"?"selected":""}>Inativo</option></select>
<b>[8] ${C?"Endereço":"Cargo"}</b><input type=text id=xa maxlength=120 value="${esc(f.end)}">
<div class=row><button data-a=sv>[9] Salvar e Gravar no Banco</button><button class=gh data-a=cl>[10] Limpar Campos</button></div>`)+`</div>`}
async function salvar(b){const email=f.email.trim().toLowerCase(),nome=f.nome.trim(),C=f.tipo=="Cliente";
if(nome.length<3||!email||!f.senha||!dg(f.tel)||!dg(f.doc))return toast(MSG.p_br,"err");
if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return toast(MSG.p_e5,"err");
if(f.senha.length<8)return toast(MSG.p_pw,"err");
if(dg(f.tel).length!=11)return toast(MSG.p_inv,"err");
if(dg(f.doc).length!=(C?11:14))return toast(MSG.p_doc,"err");
b.disabled=true;const{initializeApp,deleteApp}=await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js"),ap=initializeApp(auth.app.options,"sec"+Date.now()),au=A.getAuth(ap),sdb=F.getFirestore(ap);
try{let cred;
try{cred=await A.createUserWithEmailAndPassword(au,email,f.senha)}catch(x){if(x.code!="auth/email-already-in-use")throw x;try{cred=await A.signInWithEmailAndPassword(au,email,f.senha)}catch{return toast(MSG.p_e4,"err")}}
try{await F.setDoc(F.doc(sdb,"usuarios",email),{role:"cliente"})}catch{}
const pr=F.doc(sdb,"ambientes",env,"perfis",email);
if((await F.getDoc(pr)).exists())return toast(MSG.p_e4,"err");
await F.setDoc(pr,{uid:cred.user.uid,perfil:f.tipo,nome,email,telefone:f.tel,documento:f.doc,status:f.status,complemento:f.end.trim(),ambiente:env.toUpperCase(),criadoEm:F.serverTimestamp()});
tab="login";lg={e:email,s:""};f=nf();draw();toast(MSG.p_s)}
catch(x){console.error(x);toast(x.code=="permission-denied"?MSG.p_perm:String(x.code).startsWith("auth/")?MSG.p_e5:MSG.p_ne,"err")}
finally{await A.signOut(au).catch(()=>{});await deleteApp(ap);b.disabled=false}}
w.onclick=async e=>{const b=e.target.closest("[data-t],[data-a]");if(!b)return;if(b.dataset.t){tab=b.dataset.t;return draw()}const a=b.dataset.a;
if(a=="rs"){e.preventDefault();if(!lg.e.trim())return toast(MSG.p_e5,"err");try{await A.sendPasswordResetEmail(auth,lg.e.trim())}catch{}return toast(MSG.p_rs)}
if(a=="cl"){f=nf();return draw()}
if(a=="sv")return salvar(b);
if(a=="in"){if(!lg.e.trim()||!lg.s)return toast(MSG.p_e5,"err");b.disabled=true;try{await A.signInWithEmailAndPassword(auth,lg.e.trim(),lg.s)}catch{b.disabled=false;toast(MSG.p_e5,"err")}}};
w.oninput=e=>{const t=e.target,i=t.id;if(i=="xe")lg.e=t.value;if(i=="xs")lg.s=t.value;if(i=="xn")f.nome=t.value;if(i=="xm")f.email=t.value;if(i=="xp")f.senha=t.value;if(i=="xf")t.value=f.tel=tm(t.value);if(i=="xd")t.value=f.doc=mk(t.value,f.tipo);if(i=="xa")f.end=t.value};
w.onchange=e=>{const t=e.target;if(t.name=="xt"){f.tipo=t.value;f.doc=mk(f.doc,f.tipo);draw()}if(t.id=="xs2")f.status=t.value};
w.onkeydown=e=>{if(e.key=="Enter"&&tab=="login")w.querySelector("[data-a=in]").click()};
draw()}
export default async function(ctx,root){
const{db,F,env,user,toast}=ctx;
const R={minDelivery:30,taxa:7,freteGratisAcima:80,maxUnid:10,maxAdic:3},CUP={BRAVA10:10},AD=[["bacon","Bacon Extra",5],["cheddar","Cheddar",4],["ovo","Ovo",3]];
const DEFPR=[["BRV-001","Hambúrgueres","🍔","Brava Clássico","Pão brioche, blend 180g, queijo prato e molho da casa",32,0],["BRV-002","Hambúrgueres","🥓","Brava Duplo Bacon","2 blends 180g, cheddar e bacon",42,1],["BRV-003","Hambúrgueres","🧀","Brava Cheddar Melt","Blend 180g, cheddar cremoso e cebola caramelizada",36,0],["BRV-004","Combos","🍟","Combo Clássico","Brava Clássico, batata e refrigerante",45,0],["BRV-005","Bebidas","🥤","Refrigerante lata","350 ml",6,0],["BRV-006","Bebidas","🧃","Suco natural","400 ml",9,0],["BRV-007","Sobremesas","🍫","Brownie","Brownie de chocolate",14,0]];let PR=DEFPR,PD=[];const ICOS={"Hambúrgueres":[["🍔","Clássico"],["🥩","Carne"],["🍗","Frango"],["🐖","Porco"],["🥓","Bacon"],["🍖","Churrasco"],["🌱","Vegano"],["🧀","Queijo"]],"Combos":[["🍟","Combo"],["2️⃣","Dupla"],["3️⃣","Trio"],["4️⃣","Quarteto"],["🎉","Família"]],"Bebidas":[["🧃","Suco"],["🥤","Refrigerante"],["⚡","Energético"],["🥛","Milkshake"],["💧","Água"],["🍋","Limonada"],["☕","Café"],["🍺","Cerveja"]],"Sobremesas":[["🍫","Chocolate"],["🍓","Morango"],["🍦","Baunilha"],["🍰","Bolo"],["🍩","Donut"],["🥧","Torta"],["🍨","Sorvete"],["🥜","Amendoim"]]};
const ICO={"Hambúrgueres":"🍔","Combos":"🍟","Bebidas":"🥤","Sobremesas":"🍫"},toPR=d=>[d.id,d.categoria,d.icone||ICO[d.categoria]||"🍽️",d.nome,d.descricao||"",d.preco,d.status=="Esgotado"||d.estoque===0?1:0];
const $=s=>root.querySelector(s),brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let pg="menu",cat="Todos",q="",cart=ld(),sel={},co=nv(),ped=null,ord=[],fo="Todos",bq="",det=null,unO=null,errO=false,area="cliente",perfil=null,acTab="login",unD=null,unPD=null,PO=[],pdia="",pmod="Todos",pp=nfp();
function nfp(){return{ico:"🍔",sku:"",nome:"",cat:"Hambúrgueres",preco:"",status:"Disponível",est:"",desc:"",edit:null}}
const DEF={cliente:"menu",empresa:"painel"},AREA={cliente:["menu","checkout","orders","done","acesso","dados"],empresa:["painel","produtos","pedidosempresa","dados"]};
function nv(){return{tipo:"delivery",end:"",cupom:"",obs:"",pag:""}}
const sub=()=>Math.round(cart.reduce((t,i)=>t+(i.preco+i.ads.reduce((x,a)=>x+a[2],0))*i.q,0)*100)/100,qtd=()=>cart.reduce((t,i)=>t+i.q,0);
const calc=()=>{const s=sub(),d=co.cupom?Math.round(s*CUP[co.cupom])/100:0,l=s-d,del=co.tipo=="delivery",taxa=del&&l<=R.freteGratisAcima?R.taxa:0;return{s,d,del,taxa,t:Math.round((l+taxa)*100)/100}};
function frame(){const E=area=="empresa",nm=user?(perfil?.nome||user.email).split(" ")[0]:"Login";
const dd=`<span class=dw><button class=gh data-a=dd>👤 ${esc(nm)} ▾</button><div id=ddm class=dm hidden>${user?`<small>${esc(user.email)}${perfil?" · "+perfil.perfil:""}</small><button class=gh data-a=dados>Meus Dados</button><button class=gh data-a=out>Sair</button>`:`<button class=gh data-a=entrar>Entrar</button><button class=gh data-a=cadastrar>Cadastrar Perfil</button>`}</div></span>`;
const adm=ctx.isAdmin?`<button class=gh data-a=area>Ver como: ${E?"Empresa":"Cliente"} ⇄</button>`:"";
const side=`<aside class=side><button class=gh data-a=go data-p=pedidosempresa>▸ [M1] Pedidos</button><button class=gh data-a=go data-p=produtos>▸ [M2] Produtos</button>${["Adicionais/Combos","Caixa / Balcão","Entregadores","Cupons/Promoções","Clientes","Relatórios","Config. da Loja"].map((x,i)=>`<button class=gh disabled title="Evolução futura">▸ [M${i+3}] ${x}</button>`).join("")}<button class=gh data-a=out>▸ [M10] Sair</button></aside>`;
root.innerHTML=E?`<header class=bb><button class=gh data-a=go data-p=painel>🍔 BRAVA BURGER - EMPRESA</button><span class=sp></span>${adm}${dd}</header><div class=emp>${side}<main class=bbm id=pg></main></div><footer class=bbf>Brava Burger · Painel da Empresa · v${ctx.version}</footer>`:`<header class=bb><b>🍔 Brava Burger</b><span class=sp></span>${adm}<button class=gh id=nc data-a=home>Cardápio</button><button class=gh id=no data-a=orders>Meus Pedidos</button><button data-a=home>🛒 Carrinho (<span id=cn>0</span>)</button>${dd}</header><main class=bbm id=pg></main><footer class=bbf>Brava Burger · Hamburgueria Artesanal · v${ctx.version}</footer>`;show()}
function show(){unO?.();unO=null;unD?.();unD=null;
if(!user&&["checkout","orders","dados"].includes(pg)){toast(MSG.p_lg,"warn");pg="acesso"}
if(user&&pg=="acesso")pg=DEF[area];
if(!AREA[area].includes(pg)){if(pg!="done"&&AREA[area=="empresa"?"cliente":"empresa"].includes(pg))toast(area=="cliente"?MSG.p_e7:MSG.p_e6,"err");pg=DEF[area]}
if(pg=="done"&&!ped)pg=DEF[area];
if(location.hash.slice(1)!=pg)history.replaceState(null,"","#"+pg);
({menu,checkout,done,orders,painel,produtos,pedidosempresa,acesso,dados})[pg]();const b=$("#cn");if(b)b.textContent=qtd();
root.querySelectorAll("[data-p]").forEach(x=>x.classList.toggle("on",x.dataset.p==pg));[["#nc","menu"],["#no","orders"]].forEach(([i,p])=>$(i)?.classList.toggle("on",pg==p))}
function ld(){try{return JSON.parse(sessionStorage.getItem("bbc")||"[]")}catch{return[]}}
const svc=()=>{try{sessionStorage.setItem("bbc",JSON.stringify(cart))}catch{}};
function acesso(){loginScreen(ctx,$("#pg"),acTab)}
function dados(){const p=perfil;$("#pg").innerHTML=`<div class="panel ck"><h2>Meus Dados</h2>${[["E-mail",user.email],["Perfil",p?.perfil||"Não cadastrado (conta anterior ao cadastro de perfil)"],["Nome / Razão Social",p?.nome||"—"],["Telefone",p?.telefone||"—"],["CPF / CNPJ",p?.documento||"—"],["Status",p?.status||"—"],["Endereço / Cargo",p?.complemento||"—"],["Ambiente",p?.ambiente||env.toUpperCase()]].map(r=>`<p><b>${r[0]}:</b> ${esc(r[1])}</p>`).join("")}<button class=gh data-a=out>Sair</button></div>`}
function menu(){$("#pg").innerHTML=`<div class=chips>${["Todos","Hambúrgueres","Combos","Bebidas","Sobremesas"].map(c=>`<button class="chip ${c==cat?"on":""}" data-a=cat data-c="${c}">${c}</button>`).join("")}</div><input id=bs class=bs placeholder="🔍 Buscar produto por nome" value="${esc(q)}"><div class=lay><section id=lista class=grid></section><aside id=resumo class=panel></aside></div>`;lista();resumo()}
function lista(){$("#lista").innerHTML=PR.filter(p=>(cat=="Todos"||p[1]==cat)&&p[3].toLowerCase().includes(q.toLowerCase())).map(p=>{const[id,c,ic,nome,desc,preco,esg]=p,s=sel[id]||(sel[id]={q:1,a:[]}),x=esg?"disabled":"";
return`<div class="pc ${esg?"off":""}" data-id=${id}><span class=ic>${ic}</span><b>${nome}</b> ${esg?"<span class=tag>ESGOTADO</span>":""}<p>${desc}</p><span class=pr>${brl(preco)}</span>${c=="Hambúrgueres"?`<div class=ad><small>Adicionais pagos (máx. ${R.maxAdic}):</small>${AD.map(a=>`<label><input type=checkbox data-a=ad value=${a[0]} ${s.a.includes(a[0])?"checked":""} ${x}>${a[1]} (+${brl(a[2])})</label>`).join("")}</div>`:""}<div class=row><button class=gh data-a=dec ${x}>−</button><b>${esg?0:s.q}</b><button class=gh data-a=inc ${x}>+</button><button data-a=add ${x}>${esg?"Indisponível":"+ Adicionar"}</button></div></div>`}).join("")||"<p>Nenhum produto encontrado.</p>"}
function resumo(){$("#resumo").innerHTML=`<h3>Seu carrinho</h3>${cart.map((i,n)=>`<div class=row>${i.q}x ${esc(i.nome)}${i.ads.length?" (+"+i.ads.map(a=>a[1]).join(", ")+")":""} — ${brl((i.preco+i.ads.reduce((x,a)=>x+a[2],0))*i.q)} <button class=gh data-a=rm data-n=${n}>✕</button></div>`).join("")||"<p>Vazio. Escolha um item no cardápio.</p>"}<h3>Subtotal: ${brl(sub())}</h3><button data-a=next>Avançar para Finalizar Pedido »</button>`;const b=$("#cn");if(b)b.textContent=qtd();svc()}
function checkout(){if(!cart.length){pg="menu";return show()}
$("#pg").innerHTML=`<div class="panel ck"><h2>Finalizar Pedido</h2><div><button class=gh data-a=home>« Ir ao cardápio</button></div><b>Tipo de recebimento *</b><label><input type=radio name=tipo value=delivery ${co.tipo=="delivery"?"checked":""}>Entrega (Delivery)</label><label><input type=radio name=tipo value=retirada ${co.tipo!="delivery"?"checked":""}>Retirada no Balcão</label>
<div id=ende ${co.tipo=="delivery"?"":"hidden"}><b>Endereço de entrega *</b><input type=text id=end maxlength=150 placeholder="Rua, Número - Bairro" value="${esc(co.end)}"></div>
<b>Cupom de desconto</b><div class=row><input id=cup maxlength=20 placeholder="Digite o código" value="${co.cupom}" ${co.cupom?"disabled":""}><button data-a=cup>${co.cupom?"Remover":"Aplicar"}</button></div>
<b>Observações do pedido</b><textarea id=obs maxlength=200 placeholder="Ex.: Sem cebola, carne ao ponto... (máx. 200 caracteres)">${esc(co.obs)}</textarea>
<b>Forma de pagamento *</b><select id=pag><option value="">Selecione</option>${["PIX Online","Cartão na Entrega/Balcão"].map(x=>`<option ${co.pag==x?"selected":""}>${x}</option>`).join("")}</select><div id=tt class=tot></div><div class=row><button class=gh data-a=home>« Ir ao cardápio</button><button data-a=conf>Confirmar Pedido</button></div></div>`;tot()}
function tot(){const c=calc();$("#tt").innerHTML=`Subtotal: ${brl(c.s)} · Desconto: -${brl(c.d)} · Taxa de entrega: ${brl(c.taxa)}${c.del&&!c.taxa?" (frete grátis)":""}<br><b style="font-size:20px">Total a pagar: ${brl(c.t)}</b>`}
function done(){$("#pg").innerHTML=`<div class="panel ck"><h2>✅ Pedido recebido!</h2><p>${MSG.ps}</p><p>Código do pedido: <b>${ped.cod}</b><br>Total: <b>${brl(ped.t)}</b> · ${ped.tipo=="delivery"?"Entrega":"Retirada no balcão"}</p><button data-a=orders>Acompanhar em Meus Pedidos</button> <button class=gh data-a=home>Fazer novo pedido</button></div>`}
const soon=(t,u)=>$("#pg").innerHTML=`<div class="panel ck"><h2>${t}</h2><p>Tela da ${u} — ainda não desenvolvida (Aula 05).</p></div>`;
function painel(){if(!pdia)pdia=new Date().toLocaleDateString("sv");
$("#pg").innerHTML=`<div class=row><h2>Painel da Empresa</h2><span class=tag style="background:#15803d">Loja ABERTA ●</span></div><div class="panel row"><label>[1] Data <input type=date id=pdi value="${pdia}"></label><label>[2] Modalidade <select id=pmo>${["Todos","Delivery","Balcão"].map(x=>`<option ${x==pmod?"selected":""}>${x}</option>`).join("")}</select></label><button data-a=patu>Atualizar</button></div><h3>Resumo rápido do dia</h3><div class=cards id=pcd></div><h3>Últimos pedidos (atalho para a HU_007)</h3><div class=panel style="overflow:auto"><table class=tb><thead><tr><th>Nº<th>Hora<th>Modalidade<th>Status<th>Total<th></tr></thead><tbody id=pul></tbody></table></div>`;assina()}
function assina(){unD?.();const d0=new Date(pdia+"T00:00:00"),d1=new Date(d0.getTime()+864e5);
unD=F.onSnapshot(F.query(F.collection(db,"ambientes",env,"pedidos"),F.where("em",">=",F.Timestamp.fromDate(d0)),F.where("em","<",F.Timestamp.fromDate(d1))),s=>{PO=s.docs.map(d=>({id:d.id,...d.data({serverTimestamps:"estimate"})})).sort((a,b)=>(b.em?.seconds||0)-(a.em?.seconds||0));pc()},()=>{PO=[];pc();toast(MSG.e3,"err")})}
function pc(){if(!$("#pcd"))return;const L=PO.filter(o=>pmod=="Todos"||(pmod=="Delivery")==(o.tipo=="delivery")),n=x=>L.filter(o=>SN(o.status)==x).length,fat=L.filter(o=>SN(o.status)!="Cancelado").reduce((t,o)=>t+(o.total||0),0);
$("#pcd").innerHTML=[["Novos (Aguard.)",n("Recebido pela loja")],["Em Preparo",n("Em Preparo")],["Faturamento do Dia",brl(fat)]].map(c=>`<div class=kpi><small>${c[0]}</small><b>${c[1]}</b></div>`).join("");
$("#pul").innerHTML=L.slice(0,8).map(o=>`<tr><td>${esc(o.codigo||"")}<td>${o.em?o.em.toDate().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}):"—"}<td>${o.tipo=="delivery"?"Delivery":"Balcão"}<td>${esc(SN(o.status))}<td>${brl(o.total||0)}<td><button class=gh data-a=go data-p=pedidosempresa>Abrir Pedido</button></tr>`).join("")||"<tr><td colspan=6>Nenhum pedido nesta data.</tr>"}
function produtos(){const f=pp;$("#pg").innerHTML=`<h2>Cadastro de Produtos</h2><div class="panel ck" style="max-width:none"><b>[1] Código SKU *</b><input type=text id=ksk maxlength=10 placeholder="BRV-009" value="${esc(f.sku)}" ${f.edit?"disabled":""}><b>[2] Nome do Produto *</b><input type=text id=knm maxlength=80 value="${esc(f.nome)}"><b>[3] Categoria *</b><select id=kct>${["Hambúrgueres","Combos","Bebidas","Sobremesas"].map(c=>`<option ${c==f.cat?"selected":""}>${c}</option>`).join("")}</select><b>Ícone do produto: <span style="font-size:22px">${f.ico}</span></b><div class=icons>${(ICOS[f.cat]||[]).map(i=>`<button type=button class="ic ${i[0]==f.ico?"on":""}" data-a=ico data-i="${i[0]}" title="${i[1]}">${i[0]}<small>${i[1]}</small></button>`).join("")}</div><b>[4] Preço Unitário (R$) *</b><input type=text id=kpr maxlength=10 placeholder="36,00" value="${esc(f.preco)}"><b>[5] Status *</b><div><label><input type=radio name=kst value="Disponível" ${f.status=="Disponível"?"checked":""}>Disponível</label> <label><input type=radio name=kst value=Esgotado ${f.status=="Esgotado"?"checked":""}>Esgotado</label></div><b>[6] Estoque Inicial</b><input type=text id=kes maxlength=3 placeholder="025" value="${esc(f.est)}"><b>[7] Descrição</b><input type=text id=kds maxlength=120 value="${esc(f.desc)}"><div class=row><button data-a=ksv>[8] Salvar Produto</button><button class=gh data-a=kcl>[9] Limpar Campos</button></div></div><div id=pimp></div><h3>[10] Produtos cadastrados</h3><div class=panel style="overflow:auto"><table class=tb><thead><tr><th>SKU<th>Produto<th>Categoria<th>Preço<th>Status<th>Estoque<th>Ação</tr></thead><tbody id=ptb></tbody></table></div>`;ptbl()}
function ptbl(){$("#pimp").innerHTML=PD.length?"":`<div class=panel>O cardápio dos clientes está usando a lista padrão. <button data-a=kimp>Importar cardápio padrão para editar</button></div>`;
$("#ptb").innerHTML=PD.map(p=>`<tr><td>${esc(p.sku)}<td>${p.icone||ICO[p.categoria]||""} ${esc(p.nome)}<td>${esc(p.categoria)}<td>${brl(p.preco)}<td>${esc(p.status)}<td>${p.estoque??"—"}<td><button class=gh data-a=ked data-k="${esc(p.id)}">Editar</button> ${p.status=="Esgotado"?`<button class=gh data-a=kdis data-k="${esc(p.id)}">Disponibilizar</button>`:`<button class=gh data-a=kesg data-k="${esc(p.id)}">Esgotar</button>`}</tr>`).join("")||"<tr><td colspan=7>Nenhum produto cadastrado.</tr>"}
function pedidosempresa(){soon("Pedidos da Empresa","HU_007")}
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
root.addEventListener("click",async e=>{const mm=$("#ddm");if(mm&&!e.target.closest(".dw"))mm.hidden=true;const b=e.target.closest("[data-a]");if(!b)return;if(b.closest(".dm"))mm.hidden=true;const a=b.dataset.a,id=b.closest("[data-id]")?.dataset.id,oid=b.closest("[data-oid]")?.dataset.oid,s=sel[id];
try{
if(a=="out"){cart=[];svc();return ctx.logout()}
if(a=="dd"){$("#ddm").hidden=!$("#ddm").hidden;return}
if(a=="entrar"){acTab="login";pg="acesso";return show()}
if(a=="cadastrar"){acTab="cad";pg="acesso";return show()}
if(a=="dados"){pg="dados";return show()}
if(a=="go"){pg=b.dataset.p;return show()}
if(a=="area"){area=area=="empresa"?"cliente":"empresa";pg=DEF[area];return frame()}
if(a=="patu"){assina();return toast(MSG.p_s5)}
if(a=="ico"){pp.ico=b.dataset.i;return produtos()}
if(a=="kcl"){pp=nfp();return produtos()}
if(a=="ked"){const p=PD.find(x=>x.id==b.dataset.k);pp={sku:p.sku,nome:p.nome,cat:p.categoria,preco:String(p.preco).replace(".",","),status:p.status,est:p.estoque==null?"":String(p.estoque),desc:p.descricao||"",ico:p.icone||ICO[p.categoria]||"🍔",edit:p.id};return produtos()}
if(a=="kesg"){if(!confirm(MSG.c1))return;await F.setDoc(F.doc(db,"ambientes",env,"produtos",b.dataset.k),{status:"Esgotado",atualizadoPor:user.email,atualizadoEm:F.serverTimestamp()},{merge:true});return toast("Produto marcado como Esgotado.")}
if(a=="kdis"){const p=PD.find(x=>x.id==b.dataset.k);if(p.estoque===0)return toast(MSG.p_es0,"warn");await F.setDoc(F.doc(db,"ambientes",env,"produtos",p.id),{status:"Disponível",atualizadoPor:user.email,atualizadoEm:F.serverTimestamp()},{merge:true});return toast("Produto disponibilizado no cardápio.")}
if(a=="kimp"){await Promise.all(DEFPR.map(p=>F.setDoc(F.doc(db,"ambientes",env,"produtos",p[0]),{sku:p[0],nome:p[3],categoria:p[1],icone:p[2],preco:p[5],status:p[6]?"Esgotado":"Disponível",estoque:null,descricao:p[4],atualizadoPor:user.email,atualizadoEm:F.serverTimestamp()})));return toast(MSG.p_imp)}
if(a=="ksv"){const f=pp,sku=f.sku.trim().toUpperCase(),nome=f.nome.trim();
if(!sku||!nome||!f.cat||!f.preco.trim())return toast(MSG.p_e8,"err");
const preco=parseFloat(f.preco.replace(/\./g,"").replace(",","."));if(!(preco>0))return toast(MSG.p_pr,"err");
const ref=F.doc(db,"ambientes",env,"produtos",sku);if(!f.edit&&(await F.getDoc(ref)).exists())return toast(MSG.p_dup,"err");
const est=f.est===""?null:+f.est;
await F.setDoc(ref,{sku,nome,categoria:f.cat,icone:f.ico,preco,status:est===0?"Esgotado":f.status,estoque:est,descricao:f.desc.trim(),atualizadoPor:user.email,atualizadoEm:F.serverTimestamp()},{merge:true});
toast(MSG.p_s6);pp=nfp();return produtos()}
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
if(a=="next"){if(!cart.length)return toast(MSG.e1,"err");if(!user){toast(MSG.p_lg,"warn");acTab="login";pg="acesso";return show()}pg="checkout";return show()}
if(a=="cup"){if(co.cupom){co.cupom="";return checkout()}const k=$("#cup").value.trim().toUpperCase();if(!CUP[k])return toast(MSG.pa1,"warn");co.cupom=k;return checkout()}
if(a=="conf"){const c=calc();co.end=$("#end").value.trim();
if(c.del&&c.s<R.minDelivery)return toast(MSG.pe1,"err");if(c.del&&!co.end)return toast(MSG.pe2,"err");if(!co.pag)return toast(MSG.pg,"err");
b.disabled=true;const dados={tipo:co.tipo,endereco:c.del?co.end:"",cupom:co.cupom,obs:co.obs,pagamento:co.pag,itens:cart.map(i=>({nome:i.nome,q:i.q,preco:i.preco,adicionais:i.ads.map(x=>x[1])})),subtotal:c.s,desconto:c.d,taxa:c.taxa,total:c.t,status:"Recebido pela loja",por:user.email,versao:ctx.version,em:F.serverTimestamp()};
const cod=await F.runTransaction(db,async t=>{const cr=F.doc(db,"ambientes",env,"contadores","pedidos"),sn=await t.get(cr),n=(sn.exists()?sn.data().n:0)+1,k="#"+String(n).padStart(6,"0");t.set(cr,{n});t.set(F.doc(F.collection(db,"ambientes",env,"pedidos")),{...dados,codigo:k,numero:n});return k});
ped={cod,t:c.t,tipo:co.tipo};cart=[];svc();co=nv();pg="done";return show()}
}catch(x){console.error(x);toast("Não foi possível concluir. Tente novamente.","err");b.disabled=false}});
root.addEventListener("change",e=>{const t=e.target;if(t.name=="tipo"){co.tipo=t.value;$("#ende").hidden=t.value!="delivery";tot()}if(t.id=="pag")co.pag=t.value;if(t.id=="fs"){fo=t.value;lo()}if(t.id=="pdi"){pdia=t.value;assina()}if(t.id=="pmo"){pmod=t.value;pc()}if(t.id=="kct"){pp.cat=t.value;pp.ico=ICOS[pp.cat][0][0];produtos()}if(t.name=="kst")pp.status=t.value;});
root.addEventListener("input",e=>{const t=e.target;if(t.id=="bs"){q=t.value;lista()}if(t.id=="fn"){const v=t.value.replace(/[^0-9a-zA-Z]/g,"").slice(0,6);t.value=v?"#"+v:"";bq=t.value;lo()}if(t.id=="end")co.end=t.value;if(t.id=="ksk")t.value=pp.sku=t.value.toUpperCase().replace(/[^A-Z0-9-]/g,"");if(t.id=="knm")pp.nome=t.value;if(t.id=="kpr")t.value=pp.preco=t.value.replace(/[^\d,]/g,"");if(t.id=="kes")t.value=pp.est=t.value.replace(/\D/g,"").slice(0,3);if(t.id=="kds")pp.desc=t.value;if(t.id=="obs")co.obs=t.value});
if(user)try{perfil=(await F.getDoc(F.doc(db,"ambientes",env,"perfis",user.email.toLowerCase()))).data()||null}catch{}
if(perfil?.status=="Inativo"&&!ctx.isAdmin){root.innerHTML=`<div class=card>${MSG.p_e6}<p><button id=so>Sair</button></p></div>`;$("#so").onclick=ctx.logout;return}
area=perfil?.perfil=="Empresa"?"empresa":"cliente";pg=location.hash.slice(1)||DEF[area];
await new Promise(r=>{let f1=true;unPD=F.onSnapshot(F.collection(db,"ambientes",env,"produtos"),s=>{PD=s.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>a.id.localeCompare(b.id));PR=PD.length?PD.map(toPR):DEFPR;if(f1){f1=false;r()}else{if(pg=="menu")lista();if(pg=="produtos")ptbl()}},()=>{if(f1){f1=false;r()}})});
const hc=()=>{pg=location.hash.slice(1)||DEF[area];show()};window.addEventListener("hashchange",hc);ctx.dispose=()=>{unO?.();unD?.();unPD?.();window.removeEventListener("hashchange",hc)};frame()}
