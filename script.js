const PRODUCTS = [
  {id:"milk",name:"Fresh Milk",unit:"Litre",icon:"🥛",price:60},
  {id:"khoa",name:"Khoa / Khoya",unit:"Kg",icon:"🍮",price:320},
  {id:"curd",name:"Curd / Dahi",unit:"Litre",icon:"🥣",price:80},
  {id:"rabri",name:"Rabri",unit:"Kg",icon:"🍨",price:280}
];
const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n).toFixed(2);
const todayKey = () => new Date().toISOString().slice(0,10);
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
let prices = read("freshDairyPrices", Object.fromEntries(PRODUCTS.map(p=>[p.id,p.price])));
let quantities = Object.fromEntries(PRODUCTS.map(p=>[p.id,0]));
let history = read("freshDairyBills", []);

$("today").textContent = new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
$("priceDate").textContent = "Rates active today";

function renderProducts(){
  $("productGrid").innerHTML = PRODUCTS.map(p=>`
    <article class="product-card">
      <div class="product-top"><span class="product-icon">${p.icon}</span><span class="unit-pill">Per ${p.unit}</span></div>
      <h4>${p.name}</h4><div class="product-price">${money(prices[p.id])} <span style="color:#849188;font-weight:500">/ ${p.unit.toLowerCase()}</span></div>
      <div class="qty-row"><button data-step="-1" data-id="${p.id}" aria-label="Decrease ${p.name}">−</button>
      <input type="number" min="0" step="0.25" value="${quantities[p.id]||""}" placeholder="0" data-qty="${p.id}" aria-label="${p.name} quantity">
      <button data-step="1" data-id="${p.id}" aria-label="Increase ${p.name}">+</button></div>
    </article>`).join("");
  $("productGrid").querySelectorAll("[data-step]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.id;quantities[id]=Math.max(0,Number(quantities[id])+Number(b.dataset.step));renderProducts();renderCart();}));
  $("productGrid").querySelectorAll("[data-qty]").forEach(i=>i.addEventListener("input",()=>{quantities[i.dataset.qty]=Math.max(0,Number(i.value)||0);renderCart();}));
}
function getItems(){return PRODUCTS.filter(p=>Number(quantities[p.id])>0).map(p=>({...p,quantity:Number(quantities[p.id]),rate:Number(prices[p.id]),amount:Number(quantities[p.id])*Number(prices[p.id])}));}
function renderCart(){
  const items=getItems(), total=items.reduce((s,i)=>s+i.amount,0);
  $("cartContent").innerHTML=items.length?`<table class="cart-table"><thead><tr><th>Product</th><th>Qty</th><th>Rate</th><th>Amount</th><th></th></tr></thead><tbody>${items.map(i=>`<tr><td>${i.name}</td><td>${i.quantity} ${i.unit}</td><td>${money(i.rate)}</td><td>${money(i.amount)}</td><td><button class="remove-btn" data-remove="${i.id}" aria-label="Remove">✕</button></td></tr>`).join("")}</tbody></table>`:'<div class="empty-cart">Your bill is empty. Add a product above to begin.</div>';
  $("cartContent").querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{quantities[b.dataset.remove]=0;renderProducts();renderCart();}));
  $("totals").hidden=!items.length;$("subtotal").textContent=money(total);$("grandTotal").textContent=money(total);
  $("saveBill").disabled=!items.length;$("printBill").disabled=!items.length;
}
function renderOperator(){
  $("priceEditor").innerHTML=PRODUCTS.map(p=>`<label class="price-edit-row"><span><strong>${p.name}</strong><small>Price per ${p.unit.toLowerCase()}</small></span><input type="number" min="0" step="0.01" data-price="${p.id}" value="${prices[p.id]}"></label>`).join("");
}
function billObject(){
  const items=getItems(), total=items.reduce((s,i)=>s+i.amount,0);
  return {id:"FD-"+Date.now().toString().slice(-8),date:new Date().toISOString(),customer:$("customerName").value.trim()||"Walk-in customer",phone:$("customerPhone").value.trim(),items,total};
}
function receiptHTML(b){
  return `<div class="receipt"><h2>FRESH DAIRY</h2><div class="center">Milk • Khoa • Curd • Rabri<br>Customer bill / Cash memo</div><hr><div style="font-size:11px;line-height:1.7">Bill: ${b.id}<br>Date: ${new Date(b.date).toLocaleString("en-IN")}<br>Customer: ${escapeHTML(b.customer)}${b.phone?`<br>Mobile: ${escapeHTML(b.phone)}`:""}</div><hr><table><thead><tr><th>Item</th><th>Qty</th><th>Amount</th></tr></thead><tbody>${b.items.map(i=>`<tr><td>${i.name}<br><small>${money(i.rate)} / ${i.unit}</small></td><td>${i.quantity} ${i.unit}</td><td>${money(i.amount)}</td></tr>`).join("")}</tbody></table><hr><div class="total">TOTAL: ${money(b.total)}</div><div class="thanks">Thank you! Visit again.<br><br>____________________<br>Authorized signature</div></div>`;
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function saveCurrentBill(){
  const b=billObject();history.unshift(b);localStorage.setItem("freshDairyBills",JSON.stringify(history));renderHistory();renderStats();return b;
}
function renderHistory(){
  const list=history.slice(0,6);
  $("historyList").innerHTML=list.length?list.map(b=>`<div class="history-item"><div><strong>${escapeHTML(b.customer)}</strong><small>${new Date(b.date).toLocaleDateString("en-IN")} · ${b.items.length} item(s)</small></div><b>${money(b.total)}</b></div>`).join(""):'<p class="muted">No saved bills yet.</p>';
}
function renderStats(){
  const todays=history.filter(b=>new Date(b.date).toDateString()===new Date().toDateString());
  $("todaySales").textContent=money(todays.reduce((s,b)=>s+b.total,0));$("todayBills").textContent=todays.length;
}
$("operatorToggle").addEventListener("click",()=>{$("operatorModal").hidden=false;renderOperator();});
$("closeOperator").addEventListener("click",()=>$("operatorModal").hidden=true);
$("operatorModal").addEventListener("click",e=>{if(e.target===$("operatorModal"))$("operatorModal").hidden=true;});
$("savePrices").addEventListener("click",()=>{const next={...prices};$("priceEditor").querySelectorAll("[data-price]").forEach(i=>{const v=Number(i.value);if(i.value===""||!Number.isFinite(v)||v<0){i.focus();return;}next[i.dataset.price]=v;});prices=next;localStorage.setItem("freshDairyPrices",JSON.stringify(prices));$("operatorModal").hidden=true;renderProducts();renderCart();});
$("resetPrices").addEventListener("click",()=>{prices=Object.fromEntries(PRODUCTS.map(p=>[p.id,p.price]));renderOperator();});
$("clearBill").addEventListener("click",()=>{quantities=Object.fromEntries(PRODUCTS.map(p=>[p.id,0]));renderProducts();renderCart();});
$("saveBill").addEventListener("click",()=>{const b=saveCurrentBill();$("printArea").innerHTML=receiptHTML(b);alert("Bill saved successfully.");quantities=Object.fromEntries(PRODUCTS.map(p=>[p.id,0]));renderProducts();renderCart();});
$("printBill").addEventListener("click",()=>{const b=saveCurrentBill();$("printArea").innerHTML=receiptHTML(b);window.print();quantities=Object.fromEntries(PRODUCTS.map(p=>[p.id,0]));renderProducts();renderCart();});
$("clearHistory").addEventListener("click",()=>{if(confirm("Delete all saved bills from this browser?")){history=[];localStorage.setItem("freshDairyBills","[]");renderHistory();renderStats();}});
renderProducts();renderCart();renderHistory();renderStats();
