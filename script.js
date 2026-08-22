const WHATSAPP_NUMBER = "8144527690"; // CHANGE THIS to your WhatsApp number
const products=[
{id:1,name:"Fresh Desi Eggs",pack:"6 Eggs",price:60,emoji:"🥚",badge:"POPULAR",desc:"Small family pack"},
{id:2,name:"Fresh Desi Eggs",pack:"12 Eggs",price:110,emoji:"🥚",badge:"BEST VALUE",desc:"Perfect for weekly use"},
{id:3,name:"Fresh Desi Eggs",pack:"30 Eggs",price:270,emoji:"🥚",badge:"FAMILY PACK",desc:"Best for large families"}
];
let cart=JSON.parse(localStorage.getItem("desiova_cart")||"[]");
const productGrid=document.getElementById("productGrid"),cartDrawer=document.getElementById("cartDrawer"),overlay=document.getElementById("overlay"),cartItems=document.getElementById("cartItems"),cartCount=document.getElementById("cartCount"),cartTotal=document.getElementById("cartTotal"),checkoutModal=document.getElementById("checkoutModal");
const money=n=>"₹"+n.toLocaleString("en-IN");
function renderProducts(){productGrid.innerHTML=products.map(p=>`<article class="product-card"><span class="product-badge">${p.badge}</span><div class="product-visual">${p.emoji}</div><h3>${p.pack}</h3><p class="product-meta">${p.desc} • Farm fresh</p><div class="price-row"><span class="price">${money(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})">Add +</button></div></article>`).join("")}
function save(){localStorage.setItem("desiova_cart",JSON.stringify(cart))}
function addToCart(id){const x=cart.find(i=>i.id===id);if(x)x.qty++;else cart.push({id,qty:1});save();renderCart();openCart()}
function changeQty(id,d){const x=cart.find(i=>i.id===id);if(!x)return;x.qty+=d;if(x.qty<=0)cart=cart.filter(i=>i.id!==id);save();renderCart()}
function total(){return cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0)}
function renderCart(){if(!cart.length)cartItems.innerHTML='<div class="empty">Your cart is empty.<br>Pick a fresh egg pack to get started.</div>';else cartItems.innerHTML=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `<div class="cart-item"><div class="thumb">${p.emoji}</div><div><h4>${p.pack}</h4><p>${money(p.price)} each</p><div class="qty"><button onclick="changeQty(${p.id},-1)">−</button><b>${x.qty}</b><button onclick="changeQty(${p.id},1)">+</button><button class="remove" onclick="changeQty(${p.id},-${x.qty})">Remove</button></div></div><strong>${money(p.price*x.qty)}</strong></div>`}).join("");cartCount.textContent=cart.reduce((s,x)=>s+x.qty,0);cartTotal.textContent=money(total())}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show")}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show")}
document.getElementById("cartBtn").addEventListener("click",openCart);document.getElementById("closeCart").addEventListener("click",closeCart);overlay.addEventListener("click",()=>{closeCart();checkoutModal.classList.remove("open")});
document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
function orderMessage(customer=""){const lines=cart.map(x=>{const p=products.find(p=>p.id===x.id);return `• ${p.pack} × ${x.qty} = ${money(p.price*x.qty)}`}).join("\n");return `Hello DesiOva Farm! 🥚\nI want to place an order:\n\n${lines}\n\nTotal: ${money(total())}${customer?`\n\nCustomer: ${customer.name}\nPhone: ${customer.phone}\nAddress: ${customer.address}, ${customer.city} - ${customer.pincode}\nPayment: ${customer.payment}${customer.note?`\nNote: ${customer.note}`:""}`:""}`}
function sendWhatsApp(msg){window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank")}
document.getElementById("whatsappCartBtn").addEventListener("click",()=>{if(!cart.length)return alert("Your cart is empty.");sendWhatsApp(orderMessage())});
document.getElementById("checkoutBtn").addEventListener("click",()=>{if(!cart.length)return alert("Your cart is empty.");document.getElementById("checkoutSummary").innerHTML=`<strong>Order summary:</strong><br>${cart.map(x=>{const p=products.find(p=>p.id===x.id);return `${p.pack} × ${x.qty}`}).join("<br>")}<br><br><strong>Total: ${money(total())}</strong>`;checkoutModal.classList.add("open");overlay.classList.add("show");closeCart()});
document.getElementById("closeModal").addEventListener("click",()=>{checkoutModal.classList.remove("open");overlay.classList.remove("show")});
document.getElementById("checkoutForm").addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries());sendWhatsApp(orderMessage(data));cart=[];save();renderCart();checkoutModal.classList.remove("open");overlay.classList.remove("show");alert("Your WhatsApp order is ready. Please send the message to confirm.")});
document.getElementById("contactForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target).entries());sendWhatsApp(`Hello DesiOva Farm!\nName: ${d.name}\nPhone: ${d.phone}\nMessage: ${d.message}`);e.target.reset()});
renderProducts();renderCart();
