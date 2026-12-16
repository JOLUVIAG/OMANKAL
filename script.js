// OMANKAL: prototipo de tienda. Configura aquí el número de WhatsApp antes de publicar.
const WHATSAPP_NUMBER = ""; // Ejemplo: 5219811234567 (código de país + número, sin + ni espacios)
const products = {
  dulce: {name:"OMANKAL Dulce", detail:"Etiqueta blanca · Perfil dulce"},
  medio: {name:"OMANKAL Medio", detail:"Etiqueta crema · Perfil medio"},
  seco: {name:"OMANKAL Seco", detail:"Etiqueta negra · Perfil seco"}
};
let cart = JSON.parse(localStorage.getItem("omankal-cart") || "{}");
const $ = (id) => document.getElementById(id);
const save = () => localStorage.setItem("omankal-cart", JSON.stringify(cart));
function count(){return Object.values(cart).reduce((a,b)=>a+b,0)}
function render(){
  $("cartCount").textContent=count();
  const entries=Object.entries(cart).filter(([k,v])=>products[k]&&v>0);
  $("cartItems").innerHTML=entries.length?entries.map(([k,v])=>`<div class="cart-row"><div><strong>${products[k].name}</strong><small>${products[k].detail}</small></div><div class="quantity"><button data-action="minus" data-key="${k}" aria-label="Quitar uno">−</button><span>${v}</span><button data-action="plus" data-key="${k}" aria-label="Agregar uno">+</button></div></div>`).join(""):'<p class="empty-cart">Tu carrito está vacío.</p>';
}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function setCartOpen(open){document.body.classList.toggle("cart-open",open);$("cartDrawer").setAttribute("aria-hidden",String(!open))}
document.querySelectorAll(".add-btn").forEach(btn=>btn.addEventListener("click",()=>{const k=btn.dataset.product;cart[k]=(cart[k]||0)+1;save();render();toast(products[k].name+" agregado al carrito")}));
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("button[data-action]");if(!b)return;const k=b.dataset.key;cart[k]=(cart[k]||0)+(b.dataset.action==="plus"?1:-1);if(cart[k]<=0)delete cart[k];save();render()});
$("openCart").addEventListener("click",()=>setCartOpen(true));
$("closeCart").addEventListener("click",()=>setCartOpen(false));
$("cartBackdrop").addEventListener("click",()=>setCartOpen(false));
$("checkout").addEventListener("click",()=>{
  const entries=Object.entries(cart).filter(([k,v])=>products[k]&&v>0);
  if(!entries.length){toast("Agrega al menos un producto.");return}
  const lines=entries.map(([k,v])=>`• ${products[k].name}: ${v} botella(s)`).join("\n");
  const msg=`Hola, OMANKAL. Me gustaría consultar disponibilidad y precio para este pedido:\n\n${lines}\n\n¿Me pueden compartir el total y las opciones de entrega?`;
  if(!WHATSAPP_NUMBER){navigator.clipboard?.writeText(msg);toast("Configura el número de WhatsApp en script.js para activar pedidos.");return}
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
});
$("year").textContent=new Date().getFullYear();
render();
const accepted=sessionStorage.getItem("omankal-age-ok")==="yes";
if(accepted)$("ageScreen").classList.add("hidden");
$("ageYes").addEventListener("click",()=>{sessionStorage.setItem("omankal-age-ok","yes");$("ageScreen").classList.add("hidden")});
$("ageNo").addEventListener("click",()=>{ $("ageTitle").textContent="Acceso no disponible";$("ageScreen").querySelector("p:not(.eyebrow)").textContent="Este sitio está destinado exclusivamente a personas mayores de edad."; $("ageScreen").querySelector(".age-actions").style.display="none"; });
