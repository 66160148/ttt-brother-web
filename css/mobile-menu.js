document.addEventListener('DOMContentLoaded', () => {
  const navInner = document.querySelector('.navbar .nav-inner');
  if (!navInner) return;

  // 1. ถ้ายังไม่มีปุ่ม Hamburger ให้สร้างเพิ่มเข้าไปด้านขวาของ Navbar
  let menuBtn = navInner.querySelector('.mobile-menu-btn');
  if (!menuBtn) {
    menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.setAttribute('aria-label', 'เปิดเมนู');
    menuBtn.textContent = '☰';
    navInner.appendChild(menuBtn);
  }

  // 2. สร้างลิ้นชักเมนูมือถือ (Mobile Drawer)
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const menuItems = [
    { href: 'index.html', label: 'หน้าแรก' },
    { href: 'products.html', label: 'โปรดักส์ (6 ระบบ)' },
    { href: 'services.html', label: 'บริการด้าน IT และ AI' },
    { href: 'case-studies.html', label: 'ผลงาน' },
    { href: 'articles.html', label: 'บทความ' },
    { href: 'about.html', label: 'เกี่ยวกับ TTT' },
    { href: 'careers.html', label: 'ร่วมงานกับเรา' }
  ];

  const drawer = document.createElement('div');
  drawer.className = 'mobile-nav-drawer';
  drawer.innerHTML = `
    <ul class="mobile-nav-list">
      ${menuItems
        .map(
          item =>
            `<li><a href="${item.href}" class="${
              currentPage === item.href ? 'active' : ''
            }">${item.label}</a></li>`
        )
        .join('')}
    </ul>
    <a href="demo.html" class="mobile-nav-cta">นัดหมาย Demo</a>
  `;
  document.body.appendChild(drawer);

  // 3. เปิด-ปิดเมนูเมื่อกดปุ่ม
  menuBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    menuBtn.textContent = isOpen ? '✕' : '☰';
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // ปิดเมนูอัตโนมัติเมื่อกดลิงก์ด้านใน
  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      menuBtn.textContent = '☰';
      document.body.style.overflow = '';
    });
  });

  // ปิดเมนูถ้าผู้ใช้หมุนจอหรือขยายเป็นหน้าจอใหญ่
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && drawer.classList.contains('open')) {
      drawer.classList.remove('open');
      menuBtn.textContent = '☰';
      document.body.style.overflow = '';
    }
  });

  // ไฮไลต์เมนูหน้าปัจจุบันอัตโนมัติ (ทั้งบนคอมและมือถือ)
  document.querySelectorAll('.navbar .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.split('?')[0].split('#')[0] === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});