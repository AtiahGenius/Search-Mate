/**
 * SearchMate — Shared App Shell
 * Renders the navbar, footer, toast notifications, and theme toggle
 * for every page in the platform.
 */

// ── NAVBAR ─────────────────────────────────────────────────────────────────
function renderNavbar(activePage = '') {
  const user = Auth.currentUser();
  const isLoggedIn = Auth.isLoggedIn();
  const role = Auth.getRole();

  const navLinks = isLoggedIn
    ? role === 'ADMIN'
      ? [
          { href: 'admin-dashboard.html', label: 'Dashboard' },
          { href: 'properties.html', label: 'Listings' },
          { href: 'manage-users.html', label: 'Users' },
          { href: 'reports.html', label: 'Reports' },
        ]
      : role === 'LANDLORD'
      ? [
          { href: 'landlord-dashboard.html', label: 'Dashboard' },
          { href: 'my-properties.html', label: 'My Listings' },
          { href: 'inquiries.html', label: 'Inquiries' },
          { href: 'properties.html', label: 'Browse' },
        ]
      : [
          { href: 'properties.html', label: 'Search' },
          { href: 'saved-properties.html', label: 'Saved' },
          { href: 'my-inquiries.html', label: 'My Inquiries' },
          { href: 'tenant-dashboard.html', label: 'Dashboard' },
        ]
    : [
        { href: 'properties.html', label: 'Search' },
        { href: 'index.html', label: 'How It Works' },
        { href: 'about.html', label: 'About' },
      ];

  const unreadCount = isLoggedIn ? DB.getUnreadCount(user?.id) : 0;

  const userSection = isLoggedIn
    ? `
      <a href="notifications.html" class="notif-btn" title="Notifications" id="nav-notif-btn">
        <i class="fas fa-bell"></i>
        ${unreadCount > 0 ? `<span class="notif-badge"></span>` : ''}
      </a>
      <div class="user-menu-wrap">
        <button class="user-avatar-btn" id="user-menu-toggle">
          <div class="user-avatar">${Auth.getInitials()}</div>
          <span class="user-name">${user?.firstName || 'User'}</span>
          <i class="fas fa-chevron-down text-xs text-muted"></i>
        </button>
        <div class="user-dropdown" id="user-dropdown">
          <div class="user-dropdown-header">
            <strong>${Auth.getFullName()}</strong>
            <span>${user?.email || ''}</span>
          </div>
          ${role === 'ADMIN' ? `<a href="admin-dashboard.html" class="dropdown-item"><i class="fas fa-gauge-high"></i> Admin Dashboard</a>` : ''}
          ${role === 'LANDLORD' ? `<a href="landlord-dashboard.html" class="dropdown-item"><i class="fas fa-gauge-high"></i> My Dashboard</a>` : ''}
          ${role === 'TENANT' ? `<a href="tenant-dashboard.html" class="dropdown-item"><i class="fas fa-gauge-high"></i> My Dashboard</a>` : ''}
          <a href="profile.html" class="dropdown-item"><i class="fas fa-user-circle"></i> Profile Settings</a>
          <a href="notifications.html" class="dropdown-item"><i class="fas fa-bell"></i> Notifications ${unreadCount > 0 ? `<span class="badge badge-danger ml-auto">${unreadCount}</span>` : ''}</a>
          <div class="dropdown-divider"></div>
          <button class="dropdown-item danger" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Sign Out</button>
        </div>
      </div>
    `
    : `
      <a href="login.html" class="btn btn-ghost btn-sm">Sign In</a>
      <a href="register.html" class="btn btn-primary btn-sm">Get Started</a>
    `;

  const linksHtml = navLinks.map(l => `<a href="${l.href}" class="nav-link ${activePage === l.href ? 'active' : ''}">${l.label}</a>`).join('');

  const html = `
    <nav class="navbar" id="main-navbar">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo">
          <i class="fas fa-map-pin"></i>
          Search<em>Mate</em>
        </a>
        <div class="nav-links" id="nav-links">${linksHtml}</div>
        <div class="nav-actions">
          <button class="theme-btn" id="theme-btn" title="Toggle Theme">
            <i class="fas fa-moon" id="theme-icon"></i>
          </button>
          ${userSection}
          <button class="nav-toggle" id="nav-toggle">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  `;

  // Inject
  const target = document.getElementById('navbar-target');
  if (target) target.innerHTML = html;
  else document.body.insertAdjacentHTML('afterbegin', html);

  // Events
  _attachNavEvents();
}

function _attachNavEvents() {
  // Scroll styling
  const navbar = document.getElementById('main-navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  // Mobile toggle
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('mobile-open');
    });
  }

  // User dropdown
  const userBtn = document.getElementById('user-menu-toggle');
  const dropdown = document.getElementById('user-dropdown');
  if (userBtn && dropdown) {
    userBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => dropdown.classList.remove('open'));
  }

  // Logout
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      Auth.logout();
      showToast('Signed out', 'You have been signed out successfully.', 'info');
      setTimeout(() => window.location.href = 'index.html', 800);
    });
  }

  // Theme toggle
  const themeBtn = document.getElementById('theme-btn');
  const themeIcon = document.getElementById('theme-icon');
  if (themeBtn) {
    const saved = localStorage.getItem('searchmate_theme') || 'light';
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (themeIcon) { themeIcon.className = 'fas fa-sun'; }
    }
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
      localStorage.setItem('searchmate_theme', isDark ? 'light' : 'dark');
      if (themeIcon) themeIcon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
    });
  }
}

// ── FOOTER ──────────────────────────────────────────────────────────────────
function renderFooter() {
  const html = `
    <footer>
      <div class="container">
        <div class="grid grid-4 gap" style="gap:2.5rem;">
          <div>
            <div class="footer-logo"><i class="fas fa-map-pin"></i> Search<em>Mate</em></div>
            <p style="font-size:.875rem;line-height:1.7;max-width:260px;margin-bottom:1.25rem;">
              Doryumu Enclave's premier digital platform for finding quality, affordable accommodation.
            </p>
            <div class="flex gap-sm">
              <a href="#" class="btn btn-ghost btn-icon" style="color:#94a3b8;border-color:rgba(255,255,255,.1);font-size:.9rem;"><i class="fab fa-facebook-f"></i></a>
              <a href="#" class="btn btn-ghost btn-icon" style="color:#94a3b8;border-color:rgba(255,255,255,.1);font-size:.9rem;"><i class="fab fa-twitter"></i></a>
              <a href="#" class="btn btn-ghost btn-icon" style="color:#94a3b8;border-color:rgba(255,255,255,.1);font-size:.9rem;"><i class="fab fa-whatsapp"></i></a>
              <a href="#" class="btn btn-ghost btn-icon" style="color:#94a3b8;border-color:rgba(255,255,255,.1);font-size:.9rem;"><i class="fab fa-instagram"></i></a>
            </div>
          </div>
          <div>
            <h4>Platform</h4>
            <div class="footer-links">
              <a href="properties.html">Search Listings</a>
              <a href="register.html">Register as Tenant</a>
              <a href="register.html?role=landlord">List a Property</a>
              <a href="about.html">About SearchMate</a>
            </div>
          </div>
          <div>
            <h4>Support</h4>
            <div class="footer-links">
              <a href="about.html#contact">Contact Us</a>
              <a href="about.html#faq">FAQs</a>
              <a href="about.html#privacy">Privacy Policy</a>
              <a href="about.html#terms">Terms of Use</a>
            </div>
          </div>
          <div>
            <h4>Locations</h4>
            <div class="footer-links">
              <a href="properties.html?location=Doryumu+Central">Doryumu Central</a>
              <a href="properties.html?location=Shai+Hills+Area">Shai Hills Area</a>
              <a href="properties.html?location=Enclave+North">Enclave North</a>
              <a href="properties.html?location=Osudoku+Road">Osudoku Road</a>
            </div>
          </div>
        </div>
        <div class="footer-divider"></div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} SearchMate — Doryumu Enclave, Ghana. All rights reserved.</p>
          <p>Designed with <i class="fas fa-heart" style="color:#ef4444;"></i> for the community.</p>
        </div>
      </div>
    </footer>
  `;

  const target = document.getElementById('footer-target');
  if (target) target.innerHTML = html;
  else document.body.insertAdjacentHTML('beforeend', html);
}

// ── TOAST NOTIFICATIONS ──────────────────────────────────────────────────────
function initToastContainer() {
  if (!document.getElementById('toast-container')) {
    document.body.insertAdjacentHTML('beforeend', '<div id="toast-container"></div>');
  }
}

function showToast(title, message = '', type = 'info', duration = 4500) {
  initToastContainer();
  const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', warning: 'fa-triangle-exclamation', info: 'fa-circle-info' };
  const id = 'toast-' + Date.now();
  const html = `
    <div class="toast ${type}" id="${id}" role="alert">
      <i class="fas ${icons[type] || icons.info} toast-icon"></i>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        ${message ? `<div class="toast-msg">${message}</div>` : ''}
      </div>
      <button class="toast-close" onclick="dismissToast('${id}')" aria-label="Close"><i class="fas fa-times"></i></button>
    </div>
  `;
  document.getElementById('toast-container').insertAdjacentHTML('beforeend', html);
  setTimeout(() => dismissToast(id), duration);
}

function dismissToast(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('removing');
    setTimeout(() => el.remove(), 300);
  }
}

// ── PROPERTY CARD RENDERER ───────────────────────────────────────────────────
function renderPropertyCard(property, options = {}) {
  const { showSave = true, showEdit = false, showDelete = false } = options;
  const currentUser = Auth.currentUser();
  const isSaved = currentUser ? DB.isPropertySaved(currentUser.id, property.id) : false;
  const img = (property.images && property.images[0]) || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80';
  const landlord = DB.getUserById(property.landlordId);

  return `
    <div class="property-card" onclick="window.location.href='property-detail.html?id=${property.id}'" data-id="${property.id}">
      <div class="property-img">
        <img src="${img}" alt="${property.title}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'">
        <div class="property-badges">
          ${property.isAvailable ? `<span class="badge badge-secondary"><i class="fas fa-circle" style="font-size:.45rem;"></i> Available</span>` : `<span class="badge badge-danger"><i class="fas fa-circle" style="font-size:.45rem;"></i> Occupied</span>`}
          ${property.isFurnished ? `<span class="badge badge-accent">Furnished</span>` : ''}
          ${property.type ? `<span class="badge badge-info">${property.type}</span>` : ''}
        </div>
        ${showSave && currentUser && currentUser.roleId === DB.getRoleByName('TENANT')?.id ? `
          <button class="property-save-btn ${isSaved ? 'saved' : ''}" onclick="toggleSave(event,'${property.id}')" title="${isSaved ? 'Remove from saved' : 'Save property'}">
            <i class="fa${isSaved ? 's' : 'r'} fa-heart"></i>
          </button>
        ` : ''}
      </div>
      <div class="property-body">
        <div class="property-price">GH₵ ${property.price.toLocaleString()}<small> / month</small></div>
        <div class="property-title">${property.title}</div>
        <div class="property-location"><i class="fas fa-location-dot"></i>${property.location}</div>
        ${showEdit || showDelete ? `
          <div class="flex gap-sm mt-auto mb-2" onclick="event.stopPropagation()">
            ${showEdit ? `<a href="add-property.html?edit=${property.id}" class="btn btn-outline btn-sm" style="flex:1;"><i class="fas fa-edit"></i> Edit</a>` : ''}
            ${showDelete ? `<button class="btn btn-danger btn-sm" style="flex:1;" onclick="confirmDeleteProperty('${property.id}')"><i class="fas fa-trash"></i> Delete</button>` : ''}
          </div>
        ` : ''}
        <div class="property-specs">
          <span class="property-spec"><i class="fas fa-bed"></i>${property.bedrooms} Bed</span>
          <span class="property-spec"><i class="fas fa-bath"></i>${property.bathrooms} Bath</span>
          ${property.hasKitchen ? `<span class="property-spec"><i class="fas fa-utensils"></i>Kitchen</span>` : ''}
          <span class="property-spec" style="margin-left:auto;"><i class="fas fa-eye"></i>${property.viewsCount}</span>
        </div>
      </div>
    </div>
  `;
}

// Global save toggle
function toggleSave(event, propertyId) {
  event.stopPropagation();
  if (!Auth.isLoggedIn()) { window.location.href = 'login.html'; return; }
  const user = Auth.currentUser();
  const saved = DB.toggleSaveProperty(user.id, propertyId);
  const btn = event.currentTarget;
  const icon = btn.querySelector('i');
  if (saved) {
    btn.classList.add('saved');
    icon.className = 'fas fa-heart';
    showToast('Saved!', 'Property added to your saved list.', 'success');
  } else {
    btn.classList.remove('saved');
    icon.className = 'far fa-heart';
    showToast('Removed', 'Property removed from saved.', 'info');
  }
}

// ── PAGINATION ───────────────────────────────────────────────────────────────
function renderPagination(container, items, perPage = 9, renderFn, emptyMsg = 'No results found.') {
  let page = 1;

  function render() {
    const start = (page - 1) * perPage;
    const slice = items.slice(start, start + perPage);
    const totalPages = Math.ceil(items.length / perPage);

    if (items.length === 0) {
      container.innerHTML = `
        <div style="text-align:center;padding:4rem 1rem;grid-column:1/-1;">
          <div style="font-size:3rem;margin-bottom:1rem;color:var(--text-muted)"><i class="fas fa-search"></i></div>
          <h3 style="margin-bottom:.5rem;">${emptyMsg}</h3>
          <p style="color:var(--text-muted)">Try adjusting your filters or search terms.</p>
        </div>`;
      return;
    }

    container.innerHTML = slice.map(renderFn).join('');

    // Pagination controls
    if (totalPages > 1) {
      let paginationHtml = `<div class="flex-center" style="gap:.5rem;margin-top:2rem;grid-column:1/-1;flex-wrap:wrap;">`;
      paginationHtml += `<button class="btn btn-ghost btn-sm" onclick="changePage(${page-1})" ${page === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
      for (let i = 1; i <= totalPages; i++) {
        paginationHtml += `<button class="btn ${i === page ? 'btn-primary' : 'btn-ghost'} btn-sm" onclick="changePage(${i})">${i}</button>`;
      }
      paginationHtml += `<button class="btn btn-ghost btn-sm" onclick="changePage(${page+1})" ${page === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
      paginationHtml += `</div>`;
      container.insertAdjacentHTML('beforeend', paginationHtml);
    }
  }

  window.changePage = (p) => {
    const totalPages = Math.ceil(items.length / perPage);
    if (p < 1 || p > totalPages) return;
    page = p;
    render();
    container.closest('section, main, .section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  render();
}

// ── FORMAT HELPERS ───────────────────────────────────────────────────────────
function formatDate(dateStr, short = false) {
  if (!dateStr) return 'N/A';
  const d = new Date(dateStr);
  return short
    ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function timeAgo(dateStr) {
  if (!dateStr) return '';
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d ago`;
  return formatDate(dateStr, true);
}

function formatCurrency(num) {
  return 'GH₵ ' + Number(num).toLocaleString('en-GH', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

// ── URL PARAMS ───────────────────────────────────────────────────────────────
function getParams() {
  return Object.fromEntries(new URLSearchParams(window.location.search).entries());
}

// ── CONFIRMATION DIALOG ──────────────────────────────────────────────────────
function confirm(title, message, onConfirm, type = 'danger') {
  const existing = document.getElementById('confirm-modal');
  if (existing) existing.remove();

  const btnClass = type === 'danger' ? 'btn-danger' : 'btn-primary';
  const html = `
    <div class="modal-overlay open" id="confirm-modal">
      <div class="modal">
        <div class="modal-header">
          <h3>${title}</h3>
          <button class="btn btn-ghost btn-icon btn-sm" onclick="document.getElementById('confirm-modal').remove()">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="modal-body">
          <p style="color:var(--text-secondary);margin-bottom:1.5rem;">${message}</p>
          <div class="flex" style="justify-content:flex-end;gap:.75rem;">
            <button class="btn btn-ghost" onclick="document.getElementById('confirm-modal').remove()">Cancel</button>
            <button class="btn ${btnClass}" id="confirm-yes">Confirm</button>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', html);
  document.getElementById('confirm-yes').addEventListener('click', () => {
    document.getElementById('confirm-modal').remove();
    onConfirm();
  });
}

// ── STATUS BADGE ──────────────────────────────────────────────────────────────
function statusBadge(status) {
  const map = {
    PENDING: 'badge-accent',
    RESPONDED: 'badge-secondary',
    CLOSED: 'badge-gray',
    AVAILABLE: 'badge-secondary',
    OCCUPIED: 'badge-danger',
  };
  return `<span class="badge ${map[status] || 'badge-gray'}">${status}</span>`;
}

// ── THEME INIT ──────────────────────────────────────────────────────────────
(function initTheme() {
  const saved = localStorage.getItem('searchmate_theme');
  if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
})();

// ── PAGE INIT ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Render toast container
  initToastContainer();

  // Apply animations to elements with [data-animate]
  const animatables = document.querySelectorAll('[data-animate]');
  if (animatables.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add(e.target.dataset.animate); observer.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    animatables.forEach(el => observer.observe(el));
  }
});
