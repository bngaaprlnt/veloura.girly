/* script.js - simple SPA-ish navigation and cart */
const products = [{"id": 1, "name": "Cardigan Velvet Aurora", "price": 249000, "img": "images/prod1.svg"}, {"id": 2, "name": "Cardigan Knit Serenity", "price": 199000, "img": "images/prod2.svg"}, {"id": 3, "name": "Cardigan Oversize Luxe", "price": 329000, "img": "images/prod3.svg"}, {"id": 4, "name": "Cardigan Motif Floral", "price": 179000, "img": "images/prod4.svg"}, {"id": 5, "name": "Cardigan Rajut Beach", "price": 159000, "img": "images/prod5.svg"}, {"id": 6, "name": "Blouse Satin Elegance", "price": 219000, "img": "images/prod6.svg"}, {"id": 7, "name": "Blouse Lace Midnight", "price": 189000, "img": "images/prod7.svg"}, {"id": 8, "name": "Tunic Chiffon Breeze", "price": 149000, "img": "images/prod8.svg"}, {"id": 9, "name": "Crop Top Knit Chic", "price": 129000, "img": "images/prod9.svg"}, {"id": 10, "name": "Dress Cardigan Wrap", "price": 279000, "img": "images/prod10.svg"}];


function rupiah(n){ return "Rp " + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }

function renderProducts(containerId){
  const el = document.getElementById(containerId);
  if(!el) return;
  el.innerHTML = "";
  products.forEach(p=>{
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div class="price">${rupiah(p.price)}</div>
      <div style="margin-top:10px;">
        <button class="btn" onclick="addToCart(${p.id})">Tambah ke Keranjang</button>
      </div>
    `;
    el.appendChild(card);
  });
}

function getCart(){
  return JSON.parse(localStorage.getItem("asal_cart")||"[]");
}
function saveCart(c){ localStorage.setItem("asal_cart", JSON.stringify(c)); renderCartCount(); }
function addToCart(id){
  const p = products.find(x=>x.id===id);
  const cart = getCart();
  const found = cart.find(x=>x.id===id);
  if(found) { found.qty++; } else cart.push({id:p.id,name:p.name,price:p.price,qty:1});
  saveCart(cart);
  alert(p.name + " ditambahkan ke keranjang");
}
function removeFromCart(id){
  let cart = getCart();
  cart = cart.filter(x=>x.id!==id);
  saveCart(cart);
  renderCart();
}
function changeQty(id, delta){
  const cart = getCart();
  const it = cart.find(x=>x.id===id);
  if(!it) return;
  it.qty = Math.max(1, it.qty + delta);
  saveCart(cart);
  renderCart();
}
function renderCartCount(){
  const c = getCart().reduce((s,i)=>s+i.qty,0);
  const el = document.getElementById("cart-count");
  if(el) el.textContent = c;
}
function renderCart(){
  const el = document.getElementById("cart-items");
  if(!el) return;
  const cart = getCart();
  if(cart.length===0){
    el.innerHTML = "<p>Keranjang kosong.</p>";
    document.getElementById("cart-total").textContent = rupiah(0);
    return;
  }
  el.innerHTML = "";
  let total = 0;
  cart.forEach(item=>{
    total += item.price*item.qty;
    const row = document.createElement("div");
    row.className = "card";
    row.style.display="flex";
    row.style.gap="12px";
    row.style.alignItems="center";
    row.innerHTML = `
      <img src="images/prod${item.id}.svg" alt="${item.name}" style="width:120px;height:90px;object-fit:cover;border-radius:8px">
      <div style="flex:1">
        <h3 style="margin:0">${item.name}</h3>
        <div style="margin-top:6px">${rupiah(item.price)} x ${item.qty}</div>
        <div style="margin-top:8px">
          <button class="btn" onclick="changeQty(${item.id},-1)">-</button>
          <button class="btn" onclick="changeQty(${item.id},1)" style="margin-left:8px">+</button>
          <button class="btn" onclick="removeFromCart(${item.id})" style="margin-left:12px;background:linear-gradient(90deg,#ff6b6b,#ff944d)">Hapus</button>
        </div>
      </div>
    `;
    el.appendChild(row);
  });
  document.getElementById("cart-total").textContent = rupiah(total);
}

function initHome(){
  renderProducts("products-grid");
  renderCartCount();
}

function initCartPage(){
  renderCart();
  renderCartCount();
}

function init(){
  // basic routing by page id presence
  if(document.getElementById("products-grid")) initHome();
  if(document.getElementById("cart-items")) initCartPage();
  // attach event handlers for form
  const contactForm = document.getElementById("contact-form");
  if(contactForm){
    contactForm.addEventListener("submit", function(e){
      e.preventDefault();
      alert("Terima kasih! Pesan Anda telah dikirim (demo).");
      contactForm.reset();
    });
  }
}

document.addEventListener("DOMContentLoaded", init);
