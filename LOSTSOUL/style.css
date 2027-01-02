
/* =========================================
   LOSTSOUL STORE - COMPLETE APP.JS
   ========================================= */

// 1. SUPABASE CONFIGURATION

const SUPABASE_URL = "https://bfrcjfyiznbxtntmwkuq.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_USTEshxFfwWfL8bP8Ep1qQ_ncdXBxni";

let sb = null;

try {
  if (window.supabase) {
    sb = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_ANON_KEY
    );
  }
} catch (error) {
  console.error("Supabase Error:", error);
}


// 2. PRODUCT DATABASE

const products = [
  {
    id: 1,
    name: "LOSTSOUL Signature Tee",
    cat: "fashion",
    price: 490,
    code: "LS / 001",
    art: "LS",
    tag: "NEW"
  },
  {
    id: 2,
    name: "Essential Black Cap",
    cat: "accessory",
    price: 350,
    code: "AC / 002",
    art: "✳",
    tag: ""
  },
  {
    id: 3,
    name: "Digital Wallpaper Pack",
    cat: "digital",
    price: 129,
    code: "DG / 003",
    art: "01",
    tag: "HOT"
  },
  {
    id: 4,
    name: "Oversized Logo Hoodie",
    cat: "fashion",
    price: 890,
    code: "LS / 004",
    art: "LOST",
    tag: "NEW"
  },
  {
    id: 5,
    name: "Minimal Silver Chain",
    cat: "accessory",
    price: 290,
    code: "AC / 005",
    art: "∞",
    tag: ""
  },
  {
    id: 6,
    name: "Creator Preset Pack",
    cat: "digital",
    price: 199,
    code: "DG / 006",
    art: "✦",
    tag: ""
  },
  {
    id: 7,
    name: "Monochrome Graphic Tee",
    cat: "fashion",
    price: 550,
    code: "LS / 007",
    art: "SOUL",
    tag: ""
  },
  {
    id: 8,
    name: "Everyday Tote Bag",
    cat: "accessory",
    price: 220,
    code: "AC / 008",
    art: "◈",
    tag: ""
  },
  {
    id: 9,
    name: "PLAYBOOK 2K27",
    cat: "digital",
    price: 129,
    code: "DG / 009",
    art: "PLAYBOOK",
    tag: "NEW",
    image: "https://raw.githubusercontent.com/Armez223/LOSTSOUL-STORE-/main/products/playbook-2k27.webp"
  }
];


// 3. GLOBAL VARIABLES

const $ = id => document.getElementById(id);

const baht = number =>
  "฿" + Number(number).toLocaleString("th-TH");

let filter = "all";
let query = "";
let authMode = "login";
let currentUser = null;

let cart = [];

try {
  const savedCart = JSON.parse(
    localStorage.getItem("lostsoul_cart_v2") || "[]"
  );

  cart = Array.isArray(savedCart) ? savedCart : [];
} catch (error) {
  cart = [];
}


// 4. TOAST MESSAGE

function showToast(message) {
  const toast = $("toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


// 5. SAVE CART

function saveCart() {
  localStorage.setItem(
    "lostsoul_cart_v2",
    JSON.stringify(cart)
  );
}


// 6. RENDER PRODUCTS

function renderProducts() {

  const productGrid = $("productGrid");
  const resultCount = $("resultCount");

  if (!productGrid) {
    console.error("ไม่พบ productGrid");
    return;
  }

  let list = products.filter(product => {

    const categoryMatch =
      filter === "all" || product.cat === filter;

    const searchMatch =
      product.name.toLowerCase().includes(
        query.toLowerCase()
      );

    return categoryMatch && searchMatch;
  });

  const sortSelect = $("sortSelect");
  const sort = sortSelect ? sortSelect.value : "default";

  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  if (resultCount) {
    resultCount.textContent =
      `พบสินค้า ${list.length} รายการ`;
  }

  productGrid.innerHTML = list.map(product => `

    <article class="product-card">

      <div class="product-visual">

        ${
          product.tag
            ? `<span class="product-tag">${product.tag}</span>`
            : ""
        }

        ${
          product.image
            ? `<img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
                onerror="this.style.display='none'"
              >`
            : `<span>${product.art}</span>`
        }

      </div>

      <div class="product-info">

        <small>${product.code}</small>

        <h3>${product.name}</h3>

        <div class="product-price-row">

          <b>${baht(product.price)}</b>

          <button
            class="add"
            type="button"
            data-add="${product.id}"
          >＋</button>

        </div>

      </div>

    </article>

  `).join("") || "<p>ไม่พบสินค้าที่ค้นหา</p>";
}


// 7. CATEGORY FILTER

document.querySelectorAll("[data-filter]").forEach(button => {

  button.addEventListener("click", () => {

    filter = button.dataset.filter;

    document.querySelectorAll("[data-filter]").forEach(btn => {
      btn.classList.toggle("active", btn === button);
    });

    renderProducts();

  });

});


// 8. HOME CATEGORY BUTTONS

document.querySelectorAll("[data-category]").forEach(button => {

  button.addEventListener("click", () => {

    filter = button.dataset.category;

    document.querySelectorAll("[data-filter]").forEach(btn => {
      btn.classList.toggle(
        "active",
        btn.dataset.filter === filter
      );
    });

    renderProducts();

    const section = $("products");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth"
      });
    }

  });

});


// 9. SEARCH SYSTEM

const searchInput = $("searchInput");

if (searchInput) {

  searchInput.addEventListener("input", () => {

    query = searchInput.value.trim();

    renderProducts();

  });

}

const searchGo = $("searchGo");

if (searchGo) {

  searchGo.addEventListener("click", () => {

    query = searchInput ? searchInput.value.trim() : "";

    renderProducts();

    $("products")?.scrollIntoView({
      behavior: "smooth"
    });

  });

}

const searchToggle = $("searchToggle");

if (searchToggle) {

  searchToggle.addEventListener("click", () => {

    $("searchBar")?.classList.toggle("show");

    searchInput?.focus();

  });

}


// 10. SORT PRODUCTS

const sortSelect = $("sortSelect");

if (sortSelect) {

  sortSelect.addEventListener("change", renderProducts);

}


// 11. ADD PRODUCT TO CART

const productGrid = $("productGrid");

if (productGrid) {

  productGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-add]");

    if (!button) return;

    const id = Number(button.dataset.add);

    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        quantity: 1
      });
    }

    saveCart();
    renderCart();

    showToast("เพิ่มสินค้าในตะกร้าแล้ว");

  });

}


// 12. RENDER CART

function renderCart() {

  const cartItems = $("cartItems");
  const cartCount = $("cartCount");
  const cartTotal = $("cartTotal");

  let total = 0;
  let count = 0;

  cart = cart.filter(item =>
    products.some(product => product.id === item.id)
  );

  if (cartItems) {

    cartItems.innerHTML = cart.map(item => {

      const product = products.find(
        p => p.id === item.id
      );

      if (!product) return "";

      const subtotal = product.price * item.quantity;

      total += subtotal;
      count += item.quantity;

      return `

        <div class="cart-item">

          <div class="cart-item-info">

            <strong>${product.name}</strong>

            <small>${baht(product.price)}</small>

          </div>

          <div class="cart-item-actions">

            <button
              type="button"
              data-cart-action="minus"
              data-id="${product.id}"
            >−</button>

            <span>${item.quantity}</span>

            <button
              type="button"
              data-cart-action="plus"
              data-id="${product.id}"
            >＋</button>

            <button
              type="button"
              data-cart-action="remove"
              data-id="${product.id}"
            >×</button>

          </div>

          <b>${baht(subtotal)}</b>

        </div>

      `;

    }).join("") || "<p>ยังไม่มีสินค้าในตะกร้า</p>";

  } else {

    cart.forEach(item => {

      const product = products.find(
        p => p.id === item.id
      );

      if (product) {
        total += product.price * item.quantity;
        count += item.quantity;
      }

    });

  }

  if (cartCount) {
    cartCount.textContent = count;
  }

  if (cartTotal) {
    cartTotal.textContent = baht(total);
  }

  saveCart();

}


// 13. CART BUTTON ACTIONS

const cartItems = $("cartItems");

if (cartItems) {

  cartItems.addEventListener("click", event => {

    const button = event.target.closest("[data-cart-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.cartAction;

    const item = cart.find(p => p.id === id);

    if (!item) return;

    if (action === "plus") {
      item.quantity++;
    }

    if (action === "minus") {
      item.quantity--;

      if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== id);
      }
    }

    if (action === "remove") {
      cart = cart.filter(p => p.id !== id);
    }

    saveCart();
    renderCart();

  });

}


// 14. OPEN AND CLOSE CART

const cartBtn = $("cartBtn");

if (cartBtn) {

  cartBtn.addEventListener("click", () => {

    $("cartDrawer")?.classList.add("open");
    $("drawerBg")?.classList.add("show");

  });

}

function closeCart() {

  $("cartDrawer")?.classList.remove("open");
  $("drawerBg")?.classList.remove("show");

}

$("closeCart")?.addEventListener("click", closeCart);
$("drawerBg")?.addEventListener("click", closeCart);


// 15. CHECKOUT

const checkout = $("checkout");

if (checkout) {

  checkout.addEventListener("click", () => {

    if (cart.length === 0) {
      showToast("กรุณาเลือกสินค้าก่อน");
      return;
    }

    let message = "รายการสั่งซื้อ LOSTSOUL\n\n";
    let total = 0;

    cart.forEach(item => {

      const product = products.find(
        p => p.id === item.id
      );

      if (!product) return;

      const subtotal = product.price * item.quantity;

      total += subtotal;

      message +=
        `${product.name} x ${item.quantity} = ${baht(subtotal)}\n`;

    });

    message += `\nยอดรวมทั้งหมด: ${baht(total)}`;

    const email = "hello@lostsoul.store";

    window.location.href =
      "mailto:" + email +
      "?subject=" + encodeURIComponent("คำสั่งซื้อ LOSTSOUL") +
      "&body=" + encodeURIComponent(message);

  });

}


// 16. OPEN SEARCH / MOBILE MENU

$("mobileMenu")?.addEventListener("click", () => {
  $("nav")?.classList.toggle("show");
});

$("nav")?.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {
    $("nav")?.classList.remove("show");
  });

});


// 17. AUTH MODAL

function openAuth() {

  $("authModal")?.classList.add("show");

}

function closeAuth() {

  $("authModal")?.classList.remove("show");

}

$("accountBtn")?.addEventListener("click", async () => {

  if (currentUser) {

    const confirmLogout = confirm(
      "ต้องการออกจากระบบหรือไม่?"
    );

    if (confirmLogout && sb) {
      await sb.auth.signOut();
      showToast("ออกจากระบบแล้ว");
    }

    return;
  }

  openAuth();

});

document.querySelectorAll("[data-close]").forEach(button => {

  button.addEventListener("click", () => {

    const target = $(button.dataset.close);

    target?.classList.remove("show");

  });

});


// 18. LOGIN / SIGNUP TABS

function setAuthMode(mode) {

  authMode = mode;

  const signup = mode === "signup";

  $("authTitle").textContent =
    signup ? "สมัครสมาชิก" : "เข้าสู่ระบบ";

  $("authSub").textContent =
    signup
      ? "สร้างบัญชี LOSTSOUL ของคุณ"
      : "เข้าสู่ระบบเพื่อใช้งานบัญชีสมาชิก";

  $("authSubmit").textContent =
    signup ? "สมัครสมาชิก →" : "เข้าสู่ระบบ →";

  $("nameWrap")?.classList.toggle("hide", !signup);

  document.querySelectorAll("[data-mode]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.mode === mode
    );
  });

}

document.querySelectorAll("[data-mode]").forEach(button => {

  button.addEventListener("click", () => {
    setAuthMode(button.dataset.mode);
  });

});


// 19. SUPABASE AUTHENTICATION

const authForm = $("authForm");

if (authForm) {

  authForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (!sb) {
      $("authMsg").textContent =
        "ไม่สามารถเชื่อมต่อระบบสมาชิกได้";
      return;
    }

    const email = $("email").value.trim();
    const password = $("password").value;
    const displayName = $("displayName")?.value.trim() || "";

    const submitButton = $("authSubmit");

    submitButton.disabled = true;
    submitButton.textContent = "กำลังดำเนินการ...";

    try {

      let result;

      if (authMode === "signup") {

        result = await sb.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: displayName
            }
          }
        });

      } else {

        result = await sb.auth.signInWithPassword({
          email,
          password
        });

      }

      if (result.error) {
        throw result.error;
      }

      if (authMode === "signup" && !result.data.session) {

        $("authMsg").textContent =
          "สมัครสำเร็จ กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี";

      } else {

        $("authMsg").textContent =
          "เข้าสู่ระบบสำเร็จ";

        closeAuth();
        showToast("ยินดีต้อนรับสู่ LOSTSOUL");

      }

    } catch (error) {

      $("authMsg").textContent =
        error.message || "เกิดข้อผิดพลาด";

    } finally {

      submitButton.disabled = false;

      submitButton.textContent =
        authMode === "signup"
          ? "สมัครสมาชิก →"
          : "เข้าสู่ระบบ →";

    }

  });

}


// 20. UPDATE USER SESSION

async function checkUser() {

  if (!sb) return;

  try {

    const { data } = await sb.auth.getSession();

    currentUser = data.session?.user || null;

    updateAccountButton();

    sb.auth.onAuthStateChange((_event, session) => {

      currentUser = session?.user || null;

      updateAccountButton();

    });

  } catch (error) {

    console.error("Auth Session Error:", error);

  }

}

function updateAccountButton() {

  const button = $("accountBtn");

  if (!button) return;

  if (currentUser) {

    const name =
      currentUser.user_metadata?.display_name ||
      currentUser.email;

    button.innerHTML =
      `♙ <span>${name}</span>`;

  } else {

    button.innerHTML =
      "♙ <span>บัญชี</span>";

  }

}


// 21. INITIALIZE WEBSITE

function initLostsoul() {

  renderProducts();

  renderCart();

  checkUser();

  setAuthMode("login");

  console.log("LOSTSOUL STORE READY");

}

initLostsoul();
