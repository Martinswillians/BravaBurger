export default function(ctx,root){
const{db,F,env,user,toast}=ctx;
const R={minDelivery:30,taxa:7,freteGratisAcima:80,maxUnid:10,maxAdic:3},CUP={BRAVA10:10},AD=[["bacon","Bacon Extra",5],["cheddar","Cheddar",4],["ovo","Ovo",3]];
const PR=[["p1","Hambúrgueres","🍔","Brava Clássico","Pão brioche, blend 180g, queijo prato e molho da casa",32,0],["p2","Hambúrgueres","🥓","Brava Duplo Bacon","2 blends 180g, cheddar e bacon",42,1],["p3","Hambúrgueres","🧀","Brava Cheddar Melt","Blend 180g, cheddar cremoso e cebola caramelizada",36,0],["p4","Combos","🍟","Combo Clássico","Brava Clássico, batata e refrigerante",45,0],["p5","Bebidas","🥤","Refrigerante lata","350 ml",6,0],["p6","Bebidas","🧃","Suco natural","400 ml",9,0],["p7","Sobremesas","🍫","Brownie","Brownie de chocolate",14,0]];
const MSG={s1:"Item adicionado ao carrinho com sucesso!",e1:"Seu carrinho está vazio. Adicione ao menos um item para continuar.",e2:"Você pode pedir no máximo 10 unidades de cada produto.",a1:"Cada lanche aceita no máximo 3 adicionais.",ps:"Pedido realizado com sucesso! Acompanhe o preparo pelo código gerado.",pe1:"O valor mínimo dos itens para entrega (delivery) é de R$ 30,00.",pe2:"Informe o endereço completo para pedidos com entrega (delivery).",pa1:"Cupom inválido ou expirado. Verifique o código digitado.",pg:"Selecione a forma de pagamento."};
const $=s=>root.querySelector(s),brl=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"}),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let pg="menu",cat="Todos",q="",cart=[],sel={},co=nv(),ped=null;
function nv(){return{tipo:"delivery",end:"",cupom:"",obs:"",pag:""}}
const sub=()=>Math.round(cart.reduce((t,i)=>t+(i.preco+i.ads.reduce((x,a)=>x+a[2],0))*i.q,0)*100)/100,qtd=()=>cart.reduce((t,i)=>t+i.q,0);
const calc=()=>{const s=sub(),d=co.cupom?Math.round(s*CUP[co.cupom])/100:0,l=s-d,del=co.tipo=="delivery",taxa=del&&l<=R.freteGratisAcima?R.taxa:0;return{s,d,del,taxa,t:Math.round((l+taxa)*100)/100}};
function frame(){root.innerHTML=`<header class=bb><b>🍔 Brava Burger</b><span class=sp></span><small>${esc(user.email)}</small><button class=gh data-a=out>Sair</button><button data-a=home>🛒 Carrinho (<span id=cn>0</span>)</button></header><main class=bbm id=pg></main><footer class=bbf>Brava Burger · Hamburgueria Artesanal · v${ctx.version}</footer>`;show()}
function show(){({menu,checkout,done})[pg]();const b=$("#cn");if(b)b.textContent=qtd()}
function menu(){$("#pg").innerHTML=`<div class=chips>${["Todos","Hambúrgueres","Combos","Bebidas","Sobremesas"].map(c=>`<button class="chip ${c==cat?"on":""}" data-a=cat data-c="${c}">${c}</button>`).join("")}</div><input id=bs class=bs placeholder="🔍 Buscar produto por nome" value="${esc(q)}"><div class=lay><section id=lista class=grid></section><aside id=resumo class=panel></aside></div>`;lista();resumo()}
function lista(){$("#lista").innerHTML=PR.filter(p=>(cat=="Todos"||p[1]==cat)&&p[3].toLowerCase().includes(q.toLowerCase())).map(p=>{const[id,c,ic,nome,desc,preco,esg]=p,s=sel[id]||(sel[id]={q:1,a:[]}),x=esg?"disabled":"";
return`<div class="pc ${esg?"off":""}" data-id=${id}><span class=ic>${ic}</span><b>${nome}</b> ${esg?"<span class=tag>ESGOTADO</span>":""}<p>${desc}</p><span class=pr>${brl(preco)}</span>${c=="Hambúrgueres"?`<div class=ad><small>Adicionais pagos (máx. ${R.maxAdic}):</small>${AD.map(a=>`<label><input type=checkbox data-a=ad value=${a[0]} ${s.a.includes(a[0])?"checked":""} ${x}>${a[1]} (+${brl(a[2])})</label>`).join("")}</div>`:""}<div class=row><button class=gh data-a=dec ${x}>−</button><b>${esg?0:s.q}</b><button class=gh data-a=inc ${x}>+</button><button data-a=add ${x}>${esg?"Indisponível":"+ Adicionar"}</button></div></div>`}).join("")||"<p>Nenhum produto encontrado.</p>"}
function resumo(){$("#resumo").innerHTML=`<h3>Seu carrinho</h3>${cart.map((i,n)=>`<div class=row>${i.q}x ${esc(i.nome)}${i.ads.length?" (+"+i.ads.map(a=>a[1]).join(", ")+")":""} — ${brl((i.preco+i.ads.reduce((x,a)=>x+a[2],0))*i.q)} <button class=gh data-a=rm data-n=${n}>✕</button></div>`).join("")||"<p>Vazio. Escolha um item no cardápio.</p>"}<h3>Subtotal: ${brl(sub())}</h3><button data-a=next>Avançar para Finalizar Pedido »</button>`;const b=$("#cn");if(b)b.textContent=qtd()}
function checkout(){if(!cart.length){pg="menu";return show()}
$("#pg").innerHTML=`<div class="panel ck"><h2>Finalizar Pedido</h2><b>Tipo de recebimento *</b><label><input type=radio name=tipo value=delivery ${co.tipo=="delivery"?"checked":""}>Entrega (Delivery)</label><label><input type=radio name=tipo value=retirada ${co.tipo!="delivery"?"checked":""}>Retirada no Balcão</label>
<div id=ende ${co.tipo=="delivery"?"":"hidden"}><b>Endereço de entrega *</b><input type=text id=end maxlength=150 placeholder="Rua, Número - Bairro" value="${esc(co.end)}"></div>
<b>Cupom de desconto</b><div class=row><input id=cup maxlength=20 placeholder="Digite o código" value="${co.cupom}" ${co.cupom?"disabled":""}><button data-a=cup>${co.cupom?"Remover":"Aplicar"}</button></div>
<b>Observações do pedido</b><textarea id=obs maxlength=200 placeholder="Ex.: Sem cebola, carne ao ponto... (máx. 200 caracteres)">${esc(co.obs)}</textarea>
<b>Forma de pagamento *</b><select id=pag><option value="">Selecione</option>${["PIX Online","Cartão na Entrega/Balcão"].map(x=>`<option ${co.pag==x?"selected":""}>${x}</option>`).join("")}</select><div id=tt class=tot></div><div class=row><button class=gh data-a=home>« Voltar ao cardápio</button><button data-a=conf>Confirmar Pedido</button></div></div>`;tot()}
function tot(){const c=calc();$("#tt").innerHTML=`Subtotal: ${brl(c.s)} · Desconto: -${brl(c.d)} · Taxa de entrega: ${brl(c.taxa)}${c.del&&!c.taxa?" (frete grátis)":""}<br><b style="font-size:20px">Total a pagar: ${brl(c.t)}</b>`}
function done(){$("#pg").innerHTML=`<div class="panel ck"><h2>✅ Pedido recebido!</h2><p>${MSG.ps}</p><p>Código do pedido: <b>${ped.cod}</b><br>Total: <b>${brl(ped.t)}</b> · ${ped.tipo=="delivery"?"Entrega":"Retirada no balcão"}</p><button data-a=home>Fazer novo pedido</button></div>`}
root.addEventListener("click",async e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,id=b.closest("[data-id]")?.dataset.id,s=sel[id];
try{
if(a=="out")return ctx.logout();
if(a=="home"){pg="menu";return show()}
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
b.disabled=true;const cod=Math.random().toString(36).slice(2,8).toUpperCase();
await F.addDoc(F.collection(db,"ambientes",env,"pedidos"),{codigo:cod,tipo:co.tipo,endereco:c.del?co.end:"",cupom:co.cupom,obs:co.obs,pagamento:co.pag,itens:cart.map(i=>({nome:i.nome,q:i.q,preco:i.preco,adicionais:i.ads.map(x=>x[1])})),subtotal:c.s,desconto:c.d,taxa:c.taxa,total:c.t,status:"Recebido",por:user.email,versao:ctx.version,em:F.serverTimestamp()});
ped={cod,t:c.t,tipo:co.tipo};cart=[];co=nv();pg="done";return show()}
}catch(x){console.error(x);toast("Não foi possível concluir. Tente novamente.","err");b.disabled=false}});
root.addEventListener("change",e=>{const t=e.target;if(t.name=="tipo"){co.tipo=t.value;$("#ende").hidden=t.value!="delivery";tot()}if(t.id=="pag")co.pag=t.value});
root.addEventListener("input",e=>{const t=e.target;if(t.id=="bs"){q=t.value;lista()}if(t.id=="end")co.end=t.value;if(t.id=="obs")co.obs=t.value});
frame()}
