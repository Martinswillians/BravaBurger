import{initializeApp}from"https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import*as A from"https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import*as F from"https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const app=initializeApp({apiKey:"AIzaSyA3a4A4iiKqVXALSZKaU_xUjGN4Sn4zR9k",authDomain:"bravaburguer-479f6.firebaseapp.com",projectId:"bravaburguer-479f6",storageBucket:"bravaburguer-479f6.firebasestorage.app",messagingSenderId:"756700378472",appId:"1:756700378472:web:ab0b13622ddf13273f92dd"});
const auth=A.getAuth(app),db=F.getFirestore(app),ENV=window.BB_ENV,ADMIN="willbrasilia@gmail.com",root=document.getElementById("app"),U=p=>new URL(p,import.meta.url).href;
const NOMES={dev:["Desenvolvimento","#e67e22"],hml:["Homologação","#b7791f"]};
const toast=(t,k="ok")=>{const d=document.createElement("div");d.className="toast "+k;d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),4500)};
const ctx={auth,db,F,env:ENV,toast,logout:()=>A.signOut(auth)};
const msg=t=>{root.innerHTML=`<div class=card>${t}<p><button id=so>Sair</button></p></div>`;document.getElementById("so").onclick=ctx.logout};
function login(){root.innerHTML=`<form id=lf class=card><h2>🍔 Brava Burger</h2><input id=em type=email placeholder="E-mail" required><br><input id=pw type=password placeholder="Senha" required><br><button>Entrar</button> <a href=# id=rs>Esqueci a senha</a></form>`;
document.getElementById("lf").onsubmit=async e=>{e.preventDefault();try{await A.signInWithEmailAndPassword(auth,em.value.trim(),pw.value)}catch{toast("E-mail ou senha inválidos","err")}};
document.getElementById("rs").onclick=async e=>{e.preventDefault();if(!em.value.trim())return toast("Digite o e-mail primeiro","err");try{await A.sendPasswordResetEmail(auth,em.value.trim())}catch{}toast("Se o e-mail existir, enviamos o link de redefinição.")}}
async function mount(v){ctx.version=v;
if(NOMES[ENV])document.body.insertAdjacentHTML("afterbegin",`<div id=env style="background:${NOMES[ENV][1]}">AMBIENTE DE ${NOMES[ENV][0].toUpperCase()} · versão ${v}</div>`);
try{document.head.insertAdjacentHTML("beforeend",`<link rel=stylesheet href="${U(`v${v}/style.css`)}">`);(await import(U(`v${v}/app.js`))).default(ctx,root)}catch(x){console.error(x);msg(`Não foi possível carregar a versão ${v}. Confira se a pasta v${v} foi enviada ao GitHub.`)}}
function banner(v){document.getElementById("nv")?.remove();document.body.insertAdjacentHTML("afterbegin",`<div id=nv>Nova versão ${v} publicada neste ambiente. <button onclick="location.reload()">Atualizar agora</button></div>`)}
let unP,first=true;
A.onAuthStateChanged(auth,async u=>{unP?.();first=true;["env","adm","nv"].forEach(i=>document.getElementById(i)?.remove());
if(!u)return login();
const em=u.email.toLowerCase();let role=em==ADMIN?"dev":null;
if(!role)try{const r=await F.getDoc(F.doc(db,"usuarios",em));role=r.exists()?r.data().role:null}catch{}
Object.assign(ctx,{user:u,role,isAdmin:em==ADMIN});
if(!role)return msg("Seu usuário ainda não tem acesso ao sistema. Fale com o administrador.");
try{ctx.versions=await(await fetch(U("versions.json")+"?t="+Date.now())).json()}catch{return msg("Não foi possível carregar a lista de versões.")}
if(ENV=="admin")return ctx.isAdmin?(await import(U("admin.js"))).default(ctx,root):msg("Área restrita ao desenvolvedor.");
if(ctx.isAdmin)document.body.insertAdjacentHTML("beforeend",`<a id=adm href="../admin/">⚙ Admin</a>`);
if(role=="cliente"&&ENV=="dev")return msg("O ambiente de desenvolvimento não está disponível para o seu perfil.");
if(ENV=="dev")return mount(ctx.versions.at(-1).v);
unP=F.onSnapshot(F.doc(db,"ambientes",ENV),s=>{const v=s.exists()?s.data().versao:null;
if(first){first=false;return v?mount(v):msg("Este ambiente ainda não recebeu nenhuma versão. Aguarde a publicação.")}
if(v&&v!==ctx.version)banner(v)},()=>msg("Sem permissão para acessar este ambiente."))});
