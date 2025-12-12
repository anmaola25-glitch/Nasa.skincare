// js/main.js
// NASA - Simple e-commerce interactions, reveal animations, sticky navbar (always visible)
// - Mobile menu
// - Product modal & simple cart (localStorage)
// - Reveal on scroll
// - Smooth offset scrolling
document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const siteHeader = document.getElementById('siteHeader');

  // Mobile menu toggle
  navToggle && navToggle.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    mobileMenu.setAttribute('aria-hidden', !open);
    navToggle.classList.toggle('open', open);
  });
  mobileLinks.forEach(l => l.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    navToggle.classList.remove('open');
  }));

  // Sticky header elevated on scroll (but never hides)
  window.addEventListener('scroll', () => {
    if (window.scrollY > 16) siteHeader.classList.add('scrolled');
    else siteHeader.classList.remove('scrolled');
  });

  // Smooth scroll offset fix (account for sticky header)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const id = href.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    });
  });

  // Reveal on scroll using IntersectionObserver
  const reveals = document.querySelectorAll('.reveal');
  const obsOptions = { threshold: 0.12 };
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, obsOptions);
  reveals.forEach(el => revealObserver.observe(el));

  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Product Modal
  const productModal = document.getElementById('productModal');
  const modalClose = document.getElementById('modalClose');
  const modalContent = document.getElementById('modalContent');
  const viewButtons = document.querySelectorAll('.view-btn');

  function openModal(html) {
    modalContent.innerHTML = html;
    productModal.classList.add('open');
    productModal.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    productModal.classList.remove('open');
    productModal.setAttribute('aria-hidden', 'true');
  }
  modalClose && modalClose.addEventListener('click', closeModal);
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeModal();
  });
  // Populate modal on view
  viewButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      const id = card.dataset.id;
      const title = card.dataset.title;
      const price = card.dataset.price;
      const desc = card.querySelector('.product-desc').textContent;
      const imgSrc = card.querySelector('.product-img').getAttribute('src');
      const html = `
        <div class="modal-grid">
          <div class="modal-media">
            <img src="${imgSrc}" alt="${title}" style="width:100%;border-radius:10px;">
          </div>
          <div class="modal-info">
            <h3>${title}</h3>
            <p style="color:var(--muted)">${desc}</p>
            <p><strong>Harga: Rp ${Number(price).toLocaleString('id-ID')}</strong></p>
            <div style="margin-top:12px; display:flex; gap:8px;">
              <button class="btn btn-primary modal-add" data-id="${id}" data-title="${title}" data-price="${price}">Tambah ke Keranjang</button>
              <button class="btn btn-ghost modal-close-btn">Tutup</button>
            </div>
          </div>
        </div>
      `;
      openModal(html);

      // attach events on newly created buttons
      document.querySelector('.modal-close-btn').addEventListener('click', closeModal);
      document.querySelector('.modal-add').addEventListener('click', (ev) => {
        const el = ev.currentTarget;
        addToCart({ id: el.dataset.id, title: el.dataset.title, price: Number(el.dataset.price) }, 1);
        closeModal();
      });
    });
  });

  // Simple cart implementation
  const cartBtn = document.getElementById('cartBtn');
  const cartSidebar = document.getElementById('cartSidebar');
  const closeCart = document.getElementById('closeCart');
  const cartBody = document.getElementById('cartBody');
  const cartCountEl = document.getElementById('cartCount');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const clearCartBtn = document.getElementById('clearCartBtn');

  let CART = JSON.parse(localStorage.getItem('nasa_cart') || '[]');

  function saveCart() {
    localStorage.setItem('nasa_cart', JSON.stringify(CART));
    renderCart();
  }

  function formatIDR(num) {
    return 'Rp ' + Number(num).toLocaleString('id-ID');
  }

  function renderCart() {
    cartBody.innerHTML = '';
    if (!CART.length) {
      cartBody.innerHTML = '<p class="empty-note">Keranjang kosong.</p>';
      cartCountEl.textContent = '0';
      cartTotalEl.textContent = formatIDR(0);
      return;
    }
    CART.forEach(item => {
      const div = document.createElement('div');
      div.className = 'cart-item';
      div.innerHTML = `
        <div style="width:56px;height:56px;border-radius:8px;background:linear-gradient(135deg,#e8fff2,#fbfffb);display:inline-block"></div>
        <div class="meta">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong>${item.title}</strong>
            <button class="remove-item" data-id="${item.id}" aria-label="Hapus item" style="background:none;border:0;color:#c0392b;font-weight:700">×</button>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
            <div class="qty-controls">
              <button class="qty-decrease" data-id="${item.id}" style="background:none;border:0;padding:6px;cursor:pointer">−</button>
              <span style="min-width:20px;text-align:center">${item.qty}</span>
              <button class="qty-increase" data-id="${item.id}" style="background:none;border:0;padding:6px;cursor:pointer">+</button>
            </div>
            <div style="font-weight:700">${formatIDR(item.price * item.qty)}</div>
          </div>
        </div>
      `;
      cartBody.appendChild(div);
    });

    // attach qty & remove handlers
    cartBody.querySelectorAll('.qty-increase').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        changeQty(id, 1);
      });
    });
    cartBody.querySelectorAll('.qty-decrease').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        changeQty(id, -1);
      });
    });
    cartBody.querySelectorAll('.remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        removeItem(id);
      });
    });

    // update counts & total
    const totalQty = CART.reduce((s, i) => s + i.qty, 0);
    const totalPrice = CART.reduce((s, i) => s + i.price * i.qty, 0);
    cartCountEl.textContent = totalQty;
    cartTotalEl.textContent = formatIDR(totalPrice);
  }

  function addToCart(product, qty = 1) {
    const existing = CART.find(i => i.id === product.id);
    if (existing) existing.qty += qty;
    else CART.push({ id: product.id, title: product.title, price: Number(product.price), qty });
    saveCart();
    // open cart to show feedback
    openCart();
    // small toast effect (simple)
    flashCartCount();
  }

  function changeQty(id, delta) {
    const itm = CART.find(i => i.id === id);
    if (!itm) return;
    itm.qty += delta;
    if (itm.qty <= 0) CART = CART.filter(i => i.id !== id);
    saveCart();
  }

  function removeItem(id) {
    CART = CART.filter(i => i.id !== id);
    saveCart();
  }

  function clearCart() {
    CART = [];
    saveCart();
  }

  function openCart() {
    cartSidebar.classList.add('open');
    cartSidebar.setAttribute('aria-hidden', 'false');
  }
  function closeCartFn() {
    cartSidebar.classList.remove('open');
    cartSidebar.setAttribute('aria-hidden', 'true');
  }

  cartBtn && cartBtn.addEventListener('click', openCart);
  closeCart && closeCart.addEventListener('click', closeCartFn);
  clearCartBtn && clearCartBtn.addEventListener('click', () => {
    clearCart();
  });

  // Add buttons on product cards
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.product-card');
      const id = card.dataset.id;
      const title = card.dataset.title;
      const price = Number(card.dataset.price);
      addToCart({ id, title, price }, 1);
    });
  });

  // Checkout - prefill contact form with cart summary (simple client flow)
  checkoutBtn && checkoutBtn.addEventListener('click', () => {
    if (!CART.length) { alert('Keranjang masih kosong.'); return; }
    const form = document.getElementById('contactForm');
    if (form) {
      const summary = CART.map(i => `${i.title} x${i.qty} — ${formatIDR(i.price * i.qty)}`).join('\n');
      const total = CART.reduce((s,i)=>s+i.price*i.qty,0);
      form.subject.value = `Order: ${CART.length} item — Total ${formatIDR(total)}`;
      form.message.value = `Halo,\nSaya ingin memesan:\n${summary}\n\nTotal: ${formatIDR(total)}\nMohon info proses pemesanan dan pengiriman.`;
      // scroll to contact
      document.querySelector('a[href="#contact"]').click();
      closeCartFn();
    }
  });

  function flashCartCount() {
    cartCountEl.classList.add('flash');
    setTimeout(() => cartCountEl.classList.remove('flash'), 700);
  }

  // Load initial cart
  renderCart();

  // Contact form handling (simple validation + fake submit)
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  contactForm && contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    if (!name || !email || !message) {
      formNote.textContent = 'Silakan lengkapi kolom yang diperlukan.';
      formNote.style.color = '#c0392b';
      return;
    }
    // In production, send to server or external form handler
    formNote.textContent = 'Pesan terkirim! Tim kami akan menghubungi Anda.';
    formNote.style.color = '#0f8a4a';
    contactForm.reset();
  });

  // Close modal on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeCartFn();
      mobileMenu.classList.remove('open');
    }
  });
});