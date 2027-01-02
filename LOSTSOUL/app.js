// ใส่ Supabase Project URL และ anon/public key เพื่อเปิดระบบสมาชิก
const SUPABASE_URL="https://bfrcjfyiznbxtntmwkuq.supabase.co";
const SUPABASE_ANON_KEY="sb_publishable_USTEshxFfwWfL8bP8Ep1qQ_ncdXBxni";
const supabaseReady=window.supabase&&SUPABASE_URL.startsWith("https://")&&!SUPABASE_URL.includes("PASTE_")&&!SUPABASE_ANON_KEY.includes("PASTE_");
const sb=supabaseReady?window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;

const products=[
{id:1,name:"LOSTSOUL Signature Tee",cat:"fashion",price:490,code:"LS / 001",art:"LS",tag:"NEW"},
{id:2,name:"Essential Black Cap",cat:"accessory",price:350,code:"AC / 002",art:"✳",tag:""},
{id:4,name:"Oversized Logo Hoodie",cat:"fashion",price:890,code:"LS / 004",art:"LOST",tag:"NEW"},
{id:5,name:"Minimal Silver Chain",cat:"accessory",price:290,code:"AC / 005",art:"∞",tag:""},
{id:6,name:"Creator Preset Pack",cat:"digital",price:199,code:"DG / 006",art:"✦",tag:""},
{id:7,name:"Monochrome Graphic Tee",cat:"fashion",price:550,code:"LS / 007",art:"SOUL",tag:""},
{id:8,name:"Everyday Tote Bag",cat:"accessory",price:220,code:"AC / 008",art:"◈",tag:""},
{id:9,name:"PLAYBOOK 2K27",cat:"digital",price:129,code:"DG / 009",art:"PLAYBOOK",tag:"NEW",image:"https://raw.githubusercontent.com/Armez223/LOSTSOUL-STORE-/main/LOSTSOUL/products/playbook-2k27.webp"}
];

let cart=JSON.parse(localStorage.getItem("lostsoul_cart_v2")||"[]"),filter="all",query="";
const $=id=>document.getElementById(id);
const baht=n=>"฿"+n.toLocaleString("th-TH");

function renderProducts(){
  let list=products.filter(p=>
    (filter==="all"||p.cat===filter)&&
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const sort=$("sortSelect").value;
  if(sort==="low")list.sort((a,b)=>a.price-b.price);
  if(sort==="high")list.sort((a,b)=>b.price-a.price);

  $("resultCount").textContent=`พบสินค้า ${list.length} รายการ`;

  $("productGrid").innerHTML=list.map(p=>`
    <article class="product-card">
      <div class="product-visual">
        ${p.tag?`<span class="product-tag">${p.tag}</span>`:""}
        ${p.image
          ? `<img src="${p.image}" alt="${p.name}" class="product-image">`
          : `<span>${p.art}</span>`
        }
      </div>
      <div class="product-info">
        <small>${p.code}</small>
        <h3>${p.name}</h3>
        <div class="product-price-row">
          <b>${baht(p.price)}</b>
          <button class="add" data-add="${p.id}" aria-label="เพิ่มลงตะกร้า">＋</button>
        </div>
      </div>
    </article>
  `).join("")||"<p>ไม่พบสินค้าที่ค้นหา</p>";
}


 
function renderProducts(){
  let list=products.filter(p=>
    (filter==="all"||p.cat===filter)&&
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const sort=$("sortSelect").value;
  if(sort==="low")list.sort((a,b)=>a.price-b.price);
  if(sort==="high")list.sort((a,b)=>b.price-a.price);

  $("resultCount").textContent=`พบสินค้า ${list.length} รายการ`;

  $("productGrid").innerHTML=list.map(p=>`
    <article class="product-card">
      <div class="product-visual">
        ${p.tag?`<span class="product-tag">${p.tag}</span>`:""}
        ${p.image
          ? `<img src="${p.image}" alt="${p.name}" class="product-image">`
          : `<span>${p.art}</span>`
        }
      </div>
      <div class="product-info">
        <small>${p.code}</small>
        <h3>${p.name}</h3>
        <div class="product-price-row">
          <b>${baht(p.price)}</b>
          <button class="add" data-add="${p.id}">＋</button>
        </div>
      </div>
    </article>
  `).join("")||"<p>ไม่พบสินค้าที่ค้นหา</p>";
}
