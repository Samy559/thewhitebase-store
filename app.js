const IMG_FOLDER = 'assets/products';

let cart = JSON.parse(localStorage.getItem('twb_cart')) || [];
let orderHistory = JSON.parse(localStorage.getItem('twb_orders')) || [];
let currentUser = JSON.parse(localStorage.getItem('twb_user')) || null;
let activeDiscount = 0;
let activeCouponCode = "";

document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedProducts();
  applyCatalogFilters();
  updateCartUI();
  renderOrderHistory();
  updateAuthUI();
});

// =========================================================
// NOTIFICACIONES TOAST Y SOPORTE FLOTANTE
// =========================================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3400);
}

function openSupportToast() {
  showToast("💬 Soporte TheWhiteBase activo: Escríbenos al +52 55 4892 7802 o en la sección Contacto.");
}

// =========================================================
// NAVEGACIÓN ENTRE LAS 7 PÁGINAS DEL MAPA DEL SITIO
// =========================================================
function navigateTo(pageId) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
  const target = document.getElementById(`page-${pageId}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === pageId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function focusCatalogSearch() {
  navigateTo('catalogo');
  setTimeout(() => document.getElementById('search-input').focus(), 150);
}

function filterByCategory(categoryName) {
  navigateTo('catalogo');
  document.querySelectorAll('input[name="cat-filter"]').forEach(cb => {
    cb.checked = (cb.value === categoryName);
  });
  applyCatalogFilters();
}

// =========================================================
// GENERADOR DE RESPALDO VISUAL SVG Y PORTADAS DE PRODUCTO
// =========================================================
function generateBoxArtSVG(prod) {
  const paletteByCat = {
    "Entry Grade": { bg: "#1554D1", accent: "#F4C430", badge: "EG" },
    "High Grade": { bg: "#0B192C", accent: "#D9232E", badge: "HG" },
    "Real Grade": { bg: "#1E293B", accent: "#F4C430", badge: "RG" },
    "Master Grade": { bg: "#111827", accent: "#D9232E", badge: "MG" },
    "Herramientas y Accesorios": { bg: "#1D4ED8", accent: "#38BDF8", badge: "TOOL" }
  };
  const theme = paletteByCat[prod.category] || { bg: "#0B192C", accent: "#1554D1", badge: "KIT" };
  const shortTitle = prod.name
    .replace(/^(Entry Grade|High Grade|Real Grade|Master Grade Extreme \(MGEX\)|Master Grade)\s*/i, "")
    .slice(0, 28);

  return `
    <svg class="box-art-svg" viewBox="0 0 320 185" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad-${prod.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${theme.bg}" />
          <stop offset="100%" stop-color="#060D1A" />
        </linearGradient>
      </defs>
      <rect width="320" height="185" fill="url(#grad-${prod.id})" />
      <path d="M0 40 H320 M0 145 H320 M40 0 V185 M280 0 V185" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <polygon points="160,26 205,55 192,135 160,152 128,135 115,55" fill="rgba(255,255,255,0.07)" stroke="${theme.accent}" stroke-width="2"/>
      <polygon points="160,42 182,62 160,128 138,62" fill="${theme.accent}" opacity="0.85"/>
      <rect x="256" y="132" width="52" height="42" rx="4" fill="#D9232E"/>
      <text x="282" y="152" fill="#FFFFFF" font-family="Chakra Petch, sans-serif" font-size="13" font-weight="bold" text-anchor="middle">${theme.badge}</text>
      <text x="282" y="166" fill="#FFFFFF" font-family="Space Grotesk, sans-serif" font-size="9" text-anchor="middle">${prod.scale}</text>
      <text x="14" y="152" fill="#F4C430" font-family="Chakra Petch, sans-serif" font-size="11" font-weight="bold">${prod.id} • BANDAI SPIRITS</text>
      <text x="14" y="169" fill="#FFFFFF" font-family="Space Grotesk, sans-serif" font-size="12" font-weight="bold">${shortTitle}</text>
    </svg>
  `;
}

function getFallbackSVGDataURI(prod) {
  const svgString = generateBoxArtSVG(prod).trim();
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgString);
}

// Tarjeta de producto con foto real (-1.jpg) y respaldo automático
function createProductCardHTML(prod) {
  const mainImgPath = `${IMG_FOLDER}/${prod.id}-1.jpg`;
  const fallbackURI = getFallbackSVGDataURI(prod);

  return `
    <article class="product-card">
      <div class="product-thumb" onclick="openProductDetail('${prod.id}')" title="Clic para ver galería y ficha técnica">
        <span class="cat-pill">${prod.category}</span>
        <span class="stock-pill">Stock: ${prod.stock}</span>
        <img
          src="${mainImgPath}"
          alt="${prod.name}"
          class="product-real-img"
          loading="lazy"
          onerror="this.onerror=null; this.src='${fallbackURI}'; this.style.padding='0'; this.style.objectFit='cover';"
        >
      </div>
      <div class="product-body">
        <h3 class="product-title" onclick="openProductDetail('${prod.id}')">${prod.name}</h3>
        <p class="product-desc">${prod.desc}</p>
      </div>
      <div class="product-footer">
        <div class="product-price">$${prod.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN</div>
        <button class="btn-primary-blue full-width" onclick="addToCart('${prod.id}')">AGREGAR AL CARRITO 🛒</button>
        <div class="trust-mini">🛡️ Empaque con esquineros y doble burbuja</div>
      </div>
    </article>
  `;
}

// =========================================================
// FICHA TÉCNICA DETALLADA Y GALERÍA EN MODAL
// =========================================================
function switchDetailImage(imgSrc, btnElement) {
  const mainImg = document.getElementById('detail-main-photo');
  if (mainImg) mainImg.src = imgSrc;
  document.querySelectorAll('.detail-thumb-btn').forEach(b => b.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');
}

function openProductDetail(productId) {
  const prod = PRODUCTS_DATA.find(p => p.id === productId);
  if (!prod) return;

  const fallbackURI = getFallbackSVGDataURI(prod);
  const img1 = `${IMG_FOLDER}/${prod.id}-1.jpg`;
  const img2 = `${IMG_FOLDER}/${prod.id}-2.jpg`;
  const img3 = `${IMG_FOLDER}/${prod.id}-3.jpg`;

  const container = document.getElementById('product-detail-content');
  container.innerHTML = `
    <div class="detail-grid">
      <div>
        <div class="detail-gallery-main">
          <img
            id="detail-main-photo"
            src="${img1}"
            alt="${prod.name}"
            onerror="this.onerror=null; this.src='${fallbackURI}'; this.style.padding='0'; this.style.objectFit='cover';"
          >
        </div>
        <div class="detail-thumbs-row">
          <button type="button" class="detail-thumb-btn active" onclick="switchDetailImage('${img1}', this)">
            <img src="${img1}" alt="Vista 1" onerror="this.parentElement.style.display='none'">
          </button>
          <button type="button" class="detail-thumb-btn" onclick="switchDetailImage('${img2}', this)">
            <img src="${img2}" alt="Vista 2" onerror="this.parentElement.style.display='none'">
          </button>
          <button type="button" class="detail-thumb-btn" onclick="switchDetailImage('${img3}', this)">
            <img src="${img3}" alt="Vista 3" onerror="this.parentElement.style.display='none'">
          </button>
        </div>
      </div>

      <div>
        <span class="mecha-emblem">${prod.category} • ${prod.id}</span>
        <h3 style="color:#0B192C; margin-bottom:8px;">${prod.name}</h3>
        <p style="font-size:0.92rem; color:#475467;">${prod.desc}</p>
        <ul class="detail-specs">
          <li><strong>Fabricante:</strong> Bandai Spirits (Original Importado)</li>
          <li><strong>Escala / Grado:</strong> ${prod.scale} (${prod.category})</li>
          <li><strong>Sistema de ensamble:</strong> Snap-fit a presión (no requiere pegamento)</li>
          <li><strong>Disponibilidad inmediata:</strong> ${prod.stock} unidades en almacén</li>
          <li><strong>Protección incluida:</strong> Esquineros rígidos + doble capa de burbuja</li>
        </ul>
        <div style="font-size:1.4rem; font-weight:700; color:#1554D1; margin-bottom:12px;">
          $${prod.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN <small style="font-size:0.75rem; color:#475467;">(IVA incluido)</small>
        </div>
        <button class="btn-primary-red full-width" onclick="addToCart('${prod.id}'); closeModal('product-detail-modal');">AGREGAR AL CARRITO 🛒</button>
      </div>
    </div>
  `;
  document.getElementById('product-detail-modal').style.display = 'flex';
}

// =========================================================
// INICIO Y CATÁLOGO (FILTROS, BUSCADOR Y ORDENAMIENTO)
// =========================================================
function renderFeaturedProducts() {
  const featuredIds = ["PR001", "PR011", "PR031"];
  const featured = PRODUCTS_DATA.filter(p => featuredIds.includes(p.id));
  document.getElementById('featured-products-grid').innerHTML = featured.map(createProductCardHTML).join('');
}

function applyCatalogFilters() {
  const query = document.getElementById('search-input').value.toLowerCase().trim();
  const checkedCats = Array.from(document.querySelectorAll('input[name="cat-filter"]:checked')).map(cb => cb.value);
  const minPrice = parseFloat(document.getElementById('price-min').value) || 0;
  const maxPrice = parseFloat(document.getElementById('price-max').value) || Infinity;
  const selectedScale = document.querySelector('input[name="scale-filter"]:checked').value;
  const sortBy = document.getElementById('sort-select').value;

  let filtered = PRODUCTS_DATA.filter(p => {
    const matchesQuery = p.name.toLowerCase().includes(query) || p.id.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    const matchesCat = checkedCats.length === 0 || checkedCats.includes(p.category);
    const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
    const matchesScale = selectedScale === 'all' || p.scale === selectedScale;
    return matchesQuery && matchesCat && matchesPrice && matchesScale;
  });

  if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (sortBy === 'name-asc') filtered.sort((a, b) => a.name.localeCompare(b.name));

  document.getElementById('catalog-count-title').textContent = `CATÁLOGO DE PRODUCTOS (${filtered.length})`;
  const grid = document.getElementById('catalog-products-grid');
  grid.innerHTML = filtered.length
    ? filtered.map(createProductCardHTML).join('')
    : `<p style="grid-column:1/-1; padding:20px; background:#F4F7FA; border-radius:8px;">No se encontraron modelos con esos filtros.</p>`;
}

function resetFilters() {
  document.getElementById('search-input').value = '';
  document.querySelectorAll('input[name="cat-filter"]').forEach(cb => cb.checked = false);
  document.getElementById('price-min').value = '';
  document.getElementById('price-max').value = '';
  document.querySelector('input[name="scale-filter"][value="all"]').checked = true;
  document.getElementById('sort-select').value = 'default';
  applyCatalogFilters();
}

// =========================================================
// CARRITO DE COMPRAS, CUPONES Y CHECKOUT SIMULADO
// =========================================================
function addToCart(productId) {
  const prod = PRODUCTS_DATA.find(p => p.id === productId);
  if (!prod) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    if (existing.qty < prod.stock) {
      existing.qty += 1;
    } else {
      showToast(`⚠️ Stock máximo alcanzado para ${prod.name}`);
      return;
    }
  } else {
    cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1 });
  }
  saveAndRefreshCart();
  showToast(`🛒 Agregado: ${prod.name}`);
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  const prod = PRODUCTS_DATA.find(p => p.id === productId);
  if (!item) return;

  if (delta > 0 && prod && item.qty >= prod.stock) {
    showToast(`⚠️ Solo hay ${prod.stock} unidades disponibles.`);
    return;
  }

  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== productId);
  saveAndRefreshCart();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveAndRefreshCart();
}

function saveAndRefreshCart() {
  localStorage.setItem('twb_cart', JSON.stringify(cart));
  updateCartUI();
}

function applyCoupon() {
  const code = document.getElementById('coupon-input').value.trim().toUpperCase();
  const feedback = document.getElementById('coupon-feedback');
  if (code === 'WHITEBASE15') {
    activeDiscount = 0.15;
    activeCouponCode = code;
    feedback.textContent = "✅ Cupón WHITEBASE15 aplicado (15% de descuento).";
    showToast("🎉 Cupón WHITEBASE15 (15% OFF) activado");
  } else if (code === 'TALLER10') {
    activeDiscount = 0.10;
    activeCouponCode = code;
    feedback.textContent = "✅ Cupón TALLER10 aplicado (10% de descuento).";
    showToast("🛠️ Cupón TALLER10 (10% OFF) activado");
  } else {
    activeDiscount = 0;
    activeCouponCode = "";
    feedback.textContent = "⚠️ Código no válido. Prueba WHITEBASE15 o TALLER10.";
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById('cart-badge').textContent = totalItems;

  const tbody = document.getElementById('cart-items-body');
  const emptyMsg = document.getElementById('empty-cart-msg');

  if (cart.length === 0) {
    tbody.innerHTML = '';
    emptyMsg.style.display = 'block';
  } else {
    emptyMsg.style.display = 'none';
    tbody.innerHTML = cart.map(item => {
      const prodObj = PRODUCTS_DATA.find(p => p.id === item.id) || { id: item.id, name: item.name, category: "High Grade", scale: "1/144" };
      const thumbSrc = `${IMG_FOLDER}/${item.id}-1.jpg`;
      const fallbackURI = getFallbackSVGDataURI(prodObj);

      return `
        <tr>
          <td>
            <div style="display:flex; align-items:center; gap:12px;">
              <img
                src="${thumbSrc}"
                alt="${item.name}"
                style="width:52px; height:52px; object-fit:contain; background:#FFFFFF; border:1px solid #DCE3EC; border-radius:6px; padding:3px; flex-shrink:0;"
                onerror="this.onerror=null; this.src='${fallbackURI}'; this.style.padding='0'; this.style.objectFit='cover';"
              >
              <div>
                <strong>${item.name}</strong><br>
                <small style="color:#475467;">Código: ${item.id}</small>
              </div>
            </div>
          </td>
          <td>
            <div class="qty-control">
              <button onclick="changeQty('${item.id}', -1)">-</button>
              <span>${item.qty}</span>
              <button onclick="changeQty('${item.id}', 1)">+</button>
            </div>
          </td>
          <td>$${item.price.toLocaleString('es-MX', { minimumFractionDigits: 2 })}</td>
          <td><strong>$${(item.price * item.qty).toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN</strong></td>
          <td><button onclick="removeFromCart('${item.id}')" style="border:none;background:none;color:#D9232E;cursor:pointer;font-weight:700;" title="Eliminar producto">✕</button></td>
        </tr>
      `;
    }).join('');
  }

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const discountAmount = subtotal * activeDiscount;
  const afterDiscount = subtotal - discountAmount;
  const shipping = subtotal === 0 ? 0 : (afterDiscount >= 1200 ? 0 : 120);
  const finalTotal = afterDiscount + shipping;

  document.getElementById('summary-subtotal').textContent = `$${subtotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`;
  const discRow = document.getElementById('summary-discount-row');
  if (discountAmount > 0) {
    discRow.style.display = 'flex';
    document.getElementById('summary-discount').textContent = `-$${discountAmount.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`;
  } else {
    discRow.style.display = 'none';
  }
  document.getElementById('summary-shipping').textContent = shipping === 0 && subtotal > 0 ? "GRATIS ($0.00)" : `$${shipping.toFixed(2)} MXN`;
  document.getElementById('summary-total').textContent = `$${finalTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`;
  document.getElementById('chk-final-total').textContent = `$${finalTotal.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN`;
}

// =========================================================
// CHECKOUT SIMULADO E HISTORIAL DE PEDIDOS
// =========================================================
function openCheckoutModal() {
  if (cart.length === 0) {
    showToast("⚠️ Agrega al menos un producto a tu carrito.");
    return;
  }
  document.getElementById('checkout-form-view').style.display = 'block';
  document.getElementById('checkout-success-view').style.display = 'none';
  document.getElementById('checkout-modal').style.display = 'flex';
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
}

function completeSimulatedOrder(e) {
  e.preventDefault();
  const name = document.getElementById('chk-name').value;
  const address = document.getElementById('chk-address').value;
  const payMethod = document.getElementById('chk-payment').value;
  const totalText = document.getElementById('chk-final-total').textContent;
  const randomOrder = `#TWB-2026-${Math.floor(100 + Math.random() * 900)}`;

  const newOrder = {
    orderId: randomOrder,
    customer: name,
    address: address,
    payment: payMethod,
    total: totalText,
    itemsCount: cart.reduce((acc, i) => acc + i.qty, 0),
    date: new Date().toLocaleDateString('es-MX')
  };
  orderHistory.unshift(newOrder);
  localStorage.setItem('twb_orders', JSON.stringify(orderHistory));
  renderOrderHistory();

  document.getElementById('order-number-display').textContent = randomOrder;
  document.getElementById('order-summary-text').textContent = `Gracias, ${name}. Registramos tu pago simulado vía ${payMethod} por un total de ${totalText}.`;
  document.getElementById('checkout-form-view').style.display = 'none';
  document.getElementById('checkout-success-view').style.display = 'block';

  cart = [];
  activeDiscount = 0;
  activeCouponCode = "";
  saveAndRefreshCart();
  showToast(`✅ Orden ${randomOrder} confirmada con empaque protegido.`);
}

function renderOrderHistory() {
  const container = document.getElementById('orders-history-list');
  if (!container || orderHistory.length === 0) return;

  container.innerHTML = orderHistory.map(o => `
    <div class="order-record">
      <div>
        <strong>Orden ${o.orderId}</strong> • <small>${o.date}</small><br>
        <span style="font-size:0.86rem; color:#475467;">${o.itemsCount} artículo(s) • Pago: ${o.payment} • Total: <strong>${o.total}</strong></span>
      </div>
      <span class="status-badge-packed">🛡️ Empaque Coleccionista Listo</span>
    </div>
  `).join('');
}

// =========================================================
// REGISTRO, INICIO DE SESIÓN, CONTACTO Y MODALES LEGALES
// =========================================================
function switchAuthTab(mode) {
  document.getElementById('tab-register').classList.toggle('active', mode === 'register');
  document.getElementById('tab-login').classList.toggle('active', mode === 'login');
  document.getElementById('form-register').style.display = mode === 'register' ? 'block' : 'none';
  document.getElementById('form-login').style.display = mode === 'login' ? 'block' : 'none';
  document.getElementById('auth-feedback').textContent = '';
}

function updateAuthUI() {
  const userLabel = document.getElementById('header-user-label');
  const headerLogoutBtn = document.getElementById('header-logout-btn');
  const authLogoutBox = document.getElementById('auth-logout-box');
  const authSessionInfo = document.getElementById('auth-session-info');

  if (currentUser) {
    if (userLabel) userLabel.textContent = `👤 ${currentUser.displayName}`;
    if (headerLogoutBtn) headerLogoutBtn.style.display = 'inline-block';
    if (authLogoutBox) authLogoutBox.style.display = 'block';
    if (authSessionInfo) authSessionInfo.textContent = `Sesión activa: ${currentUser.email}`;
  } else {
    if (userLabel) userLabel.textContent = '👤 Cuenta';
    if (headerLogoutBtn) headerLogoutBtn.style.display = 'none';
    if (authLogoutBox) authLogoutBox.style.display = 'none';
    if (authSessionInfo) authSessionInfo.textContent = '';
  }
}

function handleRegisterSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const p1 = document.getElementById('reg-pass').value;
  const p2 = document.getElementById('reg-pass-confirm').value;
  const fb = document.getElementById('auth-feedback');
  if (p1 !== p2) {
    fb.style.color = '#D9232E';
    fb.textContent = '⚠️ Las contraseñas no coinciden.';
    return;
  }
  const displayName = name.split(' ')[0];
  currentUser = { name, email, displayName };
  localStorage.setItem('twb_user', JSON.stringify(currentUser));
  updateAuthUI();
  fb.style.color = '#137333';
  fb.textContent = `✅ Cuenta creada con éxito. ¡Bienvenido a bordo, ${name}!`;
  showToast(`👋 Bienvenido a TheWhiteBase, ${displayName}`);
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim();
  const fb = document.getElementById('auth-feedback');
  const displayName = email.split('@')[0];
  currentUser = { name: displayName, email, displayName };
  localStorage.setItem('twb_user', JSON.stringify(currentUser));
  updateAuthUI();
  fb.style.color = '#137333';
  fb.textContent = `✅ Sesión iniciada como ${email}.`;
  showToast("✅ Sesión iniciada correctamente");
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('twb_user');
  updateAuthUI();

  const regForm = document.getElementById('form-register');
  const loginForm = document.getElementById('form-login');
  if (regForm) regForm.reset();
  if (loginForm) loginForm.reset();

  const fb = document.getElementById('auth-feedback');
  if (fb) {
    fb.style.color = '#0B192C';
    fb.textContent = '🔒 Sesión cerrada correctamente.';
  }
  showToast("🔒 Sesión cerrada correctamente");
}

function handleContactSubmit(e) {
  e.preventDefault();
  document.getElementById('contact-feedback').textContent = '✅ Mensaje enviado a contacto@thewhitebase.com. Te responderemos en menos de 24 horas.';
  showToast("✉️ Consulta enviada al equipo técnico");
  e.target.reset();
}

function openLegalModal(type) {
  const content = document.getElementById('legal-modal-content');
  const docs = {
    devoluciones: `
      <h3>POLÍTICA DE DEVOLUCIONES — THEWHITEBASE</h3>
      <p><strong>Plazo:</strong> Hasta 15 días naturales posteriores a la recepción del paquete.</p>
      <p><strong>Condiciones:</strong> El kit debe permanecer completamente nuevo, cerrado y con sus bolsas plásticas interiores (<em>runners</em>) 100% selladas de fábrica, conservando su caja original sin etiquetas adheridas.</p>
      <p><strong>Procedimiento:</strong> Enviar correo a <code>contacto@thewhitebase.com</code> con número de pedido y evidencia fotográfica. El reembolso se procesa en un máximo de 10 días hábiles.</p>
    `,
    privacidad: `
      <h3>POLÍTICA DE PRIVACIDAD (LFPDPPP)</h3>
      <p><strong>Datos recopilados:</strong> Nombre completo, correo electrónico, teléfono/WhatsApp y dirección completa de envío.</p>
      <p><strong>Uso y Protección:</strong> Se emplean exclusivamente para procesar pedidos, coordinar entregas y brindar atención al cliente bajo cifrado SSL. Nunca compartimos ni vendemos tus datos a terceros. Puedes ejercer tus Derechos ARCO en <code>contacto@thewhitebase.com</code>.</p>
    `,
    condiciones: `
      <h3>CONDICIONES DE COMPRA</h3>
      <p><strong>Métodos de pago:</strong> Tarjetas Visa/Mastercard/AMEX, SPEI, PayPal, Mercado Pago y OXXO.</p>
      <p><strong>Envíos:</strong> Despacho en máximo 24 horas hábiles con empaque de grado coleccionista (esquineros rígidos + doble burbuja). Entrega estimada de 2 a 5 días hábiles en México. Todos los precios incluyen IVA.</p>
    `
  };
  content.innerHTML = docs[type] || '';
  document.getElementById('legal-modal').style.display = 'flex';
}