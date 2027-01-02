
/* =========================================
   LOSTSOUL STORE - COMPLETE APP.JS
   ========================================= */

// SUPABASE
const SUPABASE_URL = "https://bfrcjfyiznbxtntmwkuq.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_USTEshxFfwWfL8bP8Ep1qQ_ncdXBxni";

const sb = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// PRODUCTS
const products = [
  {id:1, name:"LOSTSOUL Signature Tee", cat:"fashion", price:490, code:"LS / 001", art:"LS", tag:"NEW"},
  {id:2, name:"Essential Black Cap", cat:"accessory", price:350, code:"AC / 002", art:"✳", tag:""},
  {id:3, name:"Digital Wallpaper Pack", cat:"digital", price:99, code:"DG / 003", art:"WALLPAPER", tag:"NEW"},
  {id:4, name:"Oversized Logo Hoodie", cat:"fashion", price:890, code:"LS / 004", art:"LOST", tag:"NEW"},
  {id:5, name:"Minimal Silver Chain", cat:"accessory", price:290, code:"AC / 005", art:"∞", tag:""},
  {id:6, name:"Creator Preset Pack", cat:"digital", price:199, code:"DG / 006", art:"PRESET", tag:""},
  {id:7, name:"Monochrome Graphic Tee", cat:"fashion", price:550, code:"LS / 007", art:"SOUL", tag:""},
  {id:8, name:"Everyday Tote Bag", cat:"accessory", price:220, code:"AC / 008", art:"◈", tag:""},
  {
    id:9,
    name:"PLAYBOOK 2K27",
    cat:"digital",
    price:129,
    code:"DG / 009",
    art:"PLAYBOOK",
    tag:"NEW",
    image:"https://raw.githubusercontent.com/Armez223/LOSTSOUL-STORE-/main/products/playbook-2k27.webp"
  }
];

// STATE
const $ = id => document.getElementById(id);
let filter = "all";
let query = "";

let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("lostsoul_cart_v2") || "[]");
  if (!Array.isArray(cart)) cart = [];
} catch {
  cart = [];
}

cart = cart.filter(item =>
  products.some(p => p.id === Number(item.id)) &&
  Number(item.qty) > 0
);

// HELPERS
const baht = n => "฿" + Number(n).toLocaleString("th-TH");

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function saveCart() {
  localStorage.setItem("lostsoul_cart_v2", JSON.stringify(cart));
  renderCart();
}

// PRODUCTS
function renderProducts() {
  const grid = $("productGrid");
  if (!grid) return;

  let list = products.filter(p =>
    (filter === "all" || p.cat === filter) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const sort = $("sortSelect")?.value || "default";

  if (sort === "low") list.sort((a,b) => a.price - b.price);
  if (sort === "high") list.sort((a,b) => b.price - a.price);

  if ($("resultCount")) {
    $("resultCount").textContent = `พบสินค้า ${list.length} รายการ`;
  }

  grid.innerHTML = list.length
    ? list.map(p => `
      <article class="product-card">
        <div class="product-visual">
          ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
          ${
            p.image
              ? `<img src="${p.image}" alt="${p.name}" class="product-image" loading="lazy">`
              : `<span>${p.art}</span>`
          }
        </div>
        <div class="product-info">
          <small>${p.code}</small>
          <h3>${p.name}</h3>
          <div class="product-price-row">
            <b>${baht(p.price)}</b>
            <button class="add" data-add="${p.id}" type="button">＋</button>
          </div>
        </div>
      </article>
    `).join("")
    : "<p>ไม่พบสินค้าที่ค้นหา</p>";
}

// FILTER
function setFilter(value) {
  filter = value;

  document.querySelectorAll("[data-filter]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === value);
  });

  renderProducts();
}

document.querySelectorAll("[data-filter]").forEach(btn => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

document.querySelectorAll("[data-category]").forEach(btn => {
  btn.addEventListener("click", () => {
    setFilter(btn.dataset.category);
    $("products")?.scrollIntoView({behavior:"smooth"});
  });
});

// SEARCH
$("searchToggle")?.addEventListener("click", () => {
  $("searchBar")?.classList.toggle("active");
  $("searchInput")?.focus();
});

$("searchGo")?.addEventListener("click", () => {
  query = $("searchInput")?.value.trim() || "";
  renderProducts();
  $("products")?.scrollIntoView({behavior:"smooth"});
});

$("searchInput")?.addEventListener("input", e => {
  query = e.target.value.trim();
  renderProducts();
});

$("sortSelect")?.addEventListener("change", renderProducts);

// ADD TO CART
$("productGrid")?.addEventListener("click", e => {
  const btn = e.target.closest("[data-add]");
  if (!btn) return;

  const id = Number(btn.dataset.add);
  const item = cart.find(p => Number(p.id) === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({id, qty:1});
  }

  saveCart();
  showToast("เพิ่มสินค้าลงตะกร้าแล้ว");
});

// CART
function renderCart() {
  const container = $("cartItems");
  if (!container) return;

  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  if ($("cartCount")) $("cartCount").textContent = count;

  let total = 0;

  container.innerHTML = cart.length
    ? cart.map(item => {
        const product = products.find(p => p.id === Number(item.id));
        if (!product) return "";

        total += product.price * item.qty;

        return `
          <div class="cart-item">
            <div>
              <strong>${product.name}</strong>
              <p>${baht(product.price)}</p>
            </div>
            <div class="qty">
              <button data-minus="${product.id}" type="button">−</button>
              <span>${item.qty}</span>
              <button data-plus="${product.id}" type="button">＋</button>
              <button data-remove="${product.id}" type="button">×</button>
            </div>
          </div>
        `;
      }).join("")
    : "<p>ยังไม่มีสินค้าในตะกร้า</p>";

  if ($("cartTotal")) $("cartTotal").textContent = baht(total);
}

$("cartItems")?.addEventListener("click", e => {
  const plus = e.target.closest("[data-plus]");
  const minus = e.target.closest("[data-minus]");
  const remove = e.target.closest("[data-remove]");

  if (plus) {
    const item = cart.find(p => p.id === Number(plus.dataset.plus));
    if (item) item.qty++;
  }

  if (minus) {
    const id = Number(minus.dataset.minus);
    const item = cart.find(p => p.id === id);
    if (item) item.qty--;
    cart = cart.filter(p => p.qty > 0);
  }

  if (remove) {
    cart = cart.filter(p => p.id !== Number(remove.dataset.remove));
  }

  saveCart();
});

// OPEN / CLOSE CART
function openCart() {
  $("cartDrawer")?.classList.add("open");
  $("drawerBg")?.classList.add("open");
}

function closeCart() {
  $("cartDrawer")?.classList.remove("open");
  $("drawerBg")?.classList.remove("open");
}

$("cartBtn")?.addEventListener("click", openCart);
$("closeCart")?.addEventListener("click", closeCart);
$("drawerBg")?.addEventListener("click", closeCart);

// CHECKOUT
$("checkout")?.addEventListener("click", () => {
  if (!cart.length) {
    showToast("กรุณาเลือกสินค้าก่อน");
    return;
  }

  let total = 0;
  let message = "รายการสั่งซื้อ LOSTSOUL\n\n";

  cart.forEach(item => {
    const p = products.find(x => x.id === Number(item.id));
    if (!p) return;

    total += p.price * item.qty;
    message += `${p.name} x ${item.qty} = ${baht(p.price * item.qty)}\n`;
  });

  message += `\nยอดรวม ${baht(total)}`;

  window.location.href =
    "mailto:hello@lostsoul.store?subject=" +
    encodeURIComponent("รายการสั่งซื้อ LOSTSOUL") +
    "&body=" + encodeURIComponent(message);
});

// MOBILE MENU
$("mobileMenu")?.addEventListener("click", () => {
  $("nav")?.classList.toggle("open");
});

$("nav")?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    $("nav")?.classList.remove("open");
  });
});

// AUTH MODAL
function openAuth() {
  $("authModal")?.classList.add("open");
}

function closeAuth() {
  $("authModal")?.classList.remove("open");
}

function setAuthMode(mode) {
  const signup = mode === "signup";

  document.querySelectorAll("[data-mode]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.mode === mode);
  });

  if ($("authTitle")) {
    $("authTitle").textContent = signup ? "สมัครสมาชิก" : "เข้าสู่ระบบ";
  }

  if ($("authSub")) {
    $("authSub").textContent = signup
      ? "สร้างบัญชี LOSTSOUL MEMBER"
      : "เข้าสู่ระบบเพื่อใช้งานบัญชีสมาชิก";
  }

  $("nameWrap")?.classList.toggle("hide", !signup);

  if ($("authSubmit")) {
    $("authSubmit").textContent = signup ? "สมัครสมาชิก →" : "เข้าสู่ระบบ →";
  }

  if ($("authMsg")) $("authMsg").textContent = "";
}

$("accountBtn")?.addEventListener("click", openAuth);

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.dataset.close === "authModal") closeAuth();
  });
});

$("authModal")?.addEventListener("click", e => {
  if (e.target.id === "authModal") closeAuth();
});

document.querySelectorAll("[data-mode]").forEach(btn => {
  btn.addEventListener("click", () => setAuthMode(btn.dataset.mode));
});

// LOGIN / REGISTER
$("authForm")?.addEventListener("submit", async e => {
  e.preventDefault();

  const email = $("email").value.trim();
  const password = $("password").value;
  const name = $("displayName")?.value.trim() || "";
  const signup = document.querySelector('[data-mode="signup"]')?.classList.contains("active");

  if (!sb) {
    $("authMsg").textContent = "ระบบสมาชิกยังเชื่อมต่อไม่สำเร็จ";
    return;
  }

  $("authSubmit").disabled = true;
  $("authMsg").textContent = "กำลังดำเนินการ...";

  try {
    let result;

    if (signup) {
      result = await sb.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: name }
        }
      });
    } else {
      result = await sb.auth.signInWithPassword({
        email,
        password
      });
    }

    if (result.error) throw result.error;

    $("authMsg").textContent = signup
      ? "สมัครสมาชิกสำเร็จ กรุณาตรวจสอบอีเมลหากระบบขอให้ยืนยัน"
      : "เข้าสู่ระบบสำเร็จ";

    if (!signup) {
      showToast("เข้าสู่ระบบสำเร็จ");
      setTimeout(closeAuth, 1000);
    }

  } catch (error) {
    $("authMsg").textContent = error.message || "เกิดข้อผิดพลาด";
  } finally {
    $("authSubmit").disabled = false;
  }
});

// CHECK USER
async function checkUser() {
  if (!sb) return;

  const { data } = await sb.auth.getSession();

  if (data?.session && $("accountBtn")) {
    $("accountBtn").innerHTML = "♙ <span>บัญชีสมาชิก</span>";
  }
}

// INIT
function initLostsoul() {
  renderProducts();
  renderCart();
  setAuthMode("login");
  checkUser();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initLostsoul);
} else {
  initLostsoul();
}
