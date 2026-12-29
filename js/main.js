/* ==========================================================================
   TTT Brother Co., Ltd. - Interactive Logic & Motion Graphics
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar Scroll Effect
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // 2. Dropdown Touch Support (Mobile menu toggle is handled by js/mobile-menu.js)

  document.querySelectorAll('.nav-item.has-dropdown > .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        link.parentElement.classList.toggle('open');
      }
    });
  });

  // 3. Scroll Reveal IntersectionObserver
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 60);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // 4. FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  // 5. Demo Booking Modal
  const modal = document.getElementById('demoModal');
  const openModalBtns = document.querySelectorAll('[data-open-demo]');
  const closeModalBtn = document.querySelector('.modal-close');
  const demoForm = document.getElementById('demoForm');

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (modal) modal.classList.add('open');
    });
  });

  if (closeModalBtn && modal) {
    closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = demoForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'ส่งข้อมูลเรียบร้อยแล้ว ✓';
      btn.style.background = '#10B981';
      setTimeout(() => {
        modal.classList.remove('open');
        demoForm.reset();
        btn.textContent = originalText;
        btn.style.background = '';
      }, 1400);
    });
  }

  // 6. Dynamic Interactive Product Switcher (products.html)
  const productData = {
    pmrp: {
      tag: 'ระบบบริหารการผลิตและวัตถุดิบ',
      title: 'PMRP',
      desc: '(Production & Material Requirement Planning) ระบบบริหารจัดการวางแผนการผลิตและจัดการวัตถุดิบสำหรับโรงงานอุตสาหกรรม ครอบคลุมตั้งแต่การคำนวณ Forecast การจัดซื้อ การจัดการชิ้นส่วน ไปจนถึงการเช็กสต็อกแบบเรียลไทม์ผ่านมือถือ',
      imgLabel: 'ภาพหน้าจอระบบ PMRP (650×350)',
      features: [
        { num: '01', title: 'Material Requirements Planning (MRP)', desc: 'วางแผนและควบคุมการผลิต' },
        { num: '02', title: 'Warehouse Management System (WMS)', desc: 'บริหารจัดการคลังสินค้า' },
        { num: '03', title: 'Transportation Management System (TMS)', desc: 'บริหารจัดการการขนส่ง' },
        { num: '04', title: 'Human Resource Management (HRM)', desc: 'บริหารทรัพยากรบุคคล' },
        { num: '05', title: 'Customer Relationship Management (CRM)', desc: 'บริหารลูกค้าและงานขาย' },
        { num: '06', title: 'Universal Link Integration (ULINK)', desc: 'เชื่อมต่อบัญชีเดิมและอุปกรณ์' },
        { num: '07', title: '3D Digital Twin & AI Real-Time Location System (RTLS)', desc: 'ผังโรงงาน 3D และติดตามพิกัด' }
      ]
    },
    spaceship: {
      tag: 'TTT SpaceShip',
      title: 'TTT SpaceShip',
      desc: '[คำอธิบายรายละเอียดของระบบนี้]',
      imgLabel: 'ภาพหน้าจอระบบ TTT SpaceShip (650×350)',
      features: [
        { num: '01', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '02', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '03', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '04', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '05', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '06', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
      ]
    },
    hwss: {
      tag: 'ระบบจัดตารางเวรบุคลลากรทางการแพทย์',
      title: 'HWSS',
      desc: 'HWSS (Health Care Workforce Scheduling System / ระบบจัดตารางเวร). ระบบจัดตารางเวรอัตโนมัติ รองรับระบบ Self-Service สำหรับพนักงาน และคำนวณค่าล่วงเวลา (OT) โดยสามารถเชื่อมต่อข้อมูลกับระบบ SAP ได้',
      imgLabel: 'ภาพหน้าจอระบบ HWSS (650×350)',
      features: [
        { num: '01', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '02', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '03', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '04', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '05', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '06', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
      ]
    },
    '2hand': {
      tag: 'แพลตฟอร์มซื้อขายสินค้ามือสองครบวงจร',
      title: '2HandToYou',
      desc: 'ระบบบริหารจัดการร้านค้าและมาร์เก็ตเพลสสินค้ามือสอง ครอบคลุมการประเมินราคา การรับซื้อ การตรวจสภาพสินค้า และการขายหน้าร้าน-ออนไลน์',
      imgLabel: 'ภาพหน้าจอระบบ 2HandToYou (650×350)',
      features: [
        { num: '01', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '02', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '03', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '04', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '05', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '06', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
      ]
    },
    smartclinic: {
      tag: 'ระบบบริหารจัดการคลินิกและสถานพยาบาล',
      title: 'SmartClinic',
      desc: 'ซอฟต์แวร์บริหารคลินิกยุคใหม่ ครบจบตั้งแต่ระบบนัดหมาย เวชระเบียนอิเล็กทรอนิกส์ (EMR) การจ่ายยา การคิดเงิน ไปจนถึงระบบ CRM ดูแลคนไข้',
      imgLabel: 'ภาพหน้าจอระบบ SmartClinic (650×350)',
      features: [
        { num: '01', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '02', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '03', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '04', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '05', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '06', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
      ]
    },
    saveyang: {
      tag: 'ระบบจัดการยางรถบรรทุกและการซ่อมบำรุง',
      title: 'SaveYang',
      desc: 'ระบบจัดการศูนย์บริการยางรถยนต์และอู่ซ่อมบำรุง ครบครันด้วยระบบค้นหาขนาดยาง ประวัติการซ่อมรถลูกค้า การรับประกันยาง และระบบแจ้งเตือนเช็กระยะ',
      imgLabel: 'ภาพหน้าจอระบบ SaveYang (650×350)',
      features: [
        { num: '01', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '02', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '03', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '04', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '05', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
        { num: '06', title: 'ชื่อฟีเจอร์หลัก', desc: 'รายละเอียดของฟีเจอร์' },
      ]
    }
  };

  const productTabs = document.querySelectorAll('[data-product-tab]');
  if (productTabs.length > 0) {
    productTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        productTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const key = tab.getAttribute('data-product-tab');
        const data = productData[key];
        if (!data) return;

        document.getElementById('prod-eyebrow').textContent = data.tag;
        document.getElementById('prod-title').textContent = data.title;
        document.getElementById('prod-desc').textContent = data.desc;
        document.getElementById('prod-img').textContent = data.imgLabel;

        const grid = document.getElementById('prod-features-grid');
        grid.innerHTML = data.features.map(f => `
          <div class="card-hover" style="background: var(--sky-50); border-color: transparent;">
            <span class="card-num">${f.num}</span>
            <h4 style="font-size:1.05rem; margin-bottom:6px; color:var(--navy-900);">${f.title}</h4>
            <p style="font-size:0.86rem; color:var(--slate-500);">${f.desc}</p>
          </div>
        `).join('');
      });
    });

    // Check URL hash or query param ?item=...
    const urlParams = new URLSearchParams(window.location.search);
    const item = urlParams.get('item');
    if (item && productData[item]) {
      const targetTab = document.querySelector(`[data-product-tab="${item}"]`);
      if (targetTab) targetTab.click();
    }
  }

  // 7. Dynamic Interactive Service Switcher (services.html)
  const serviceData = {
    consulting: {
      tag: 'บริการให้คำปรึกษาด้านเทคโนโลยีสารสนเทศ',
      title: 'IT Consulting',
      desc: 'วางกลยุทธ์ด้านดิจิทัล ออกแบบสถาปัตยกรรมระบบ และวิเคราะห์กระบวนการทำงาน (Workflow) โดยทีมผู้เชี่ยวชาญ เพื่อช่วยให้องค์กรลงทุนด้านเทคโนโลยีได้อย่างคุ้มค่าและตรงจุด',
      imgLabel: 'ภาพหน้าจอ/งานให้คำปรึกษา IT Consulting (650×350)'
    },
    outsource: {
      tag: 'บริการจัดหาบุคลากรผู้เชี่ยวชาญด้านไอที',
      title: 'IT Outsource',
      desc: 'เสริมความแข็งแกร่งให้ทีมพัฒนาซอฟต์แวร์ด้วยบุคลากรไอทีมืออาชีพ ทั้ง Developer, System Analyst, UX/UI Designer และ QA Tester พร้อมเริ่มงานได้ทันทีโดยไม่ต้องแบกรับภาระการสรรหา',
      imgLabel: 'ภาพทีมงาน IT Outsource (650×350)'
    },
    aisecurity: {
      tag: 'โซลูชันปัญญาประดิษฐ์และความปลอดภัยไซเบอร์',
      title: 'AI & Security',
      desc: 'ยกระดับความปลอดภัยของข้อมูลและโครงสร้างพื้นฐานไอทีด้วยเทคโนโลยี AI วิเคราะห์ความเสี่ยง ป้องกันการโจมตีทางไซเบอร์ และบริหารจัดการสิทธิ์การเข้าถึงข้อมูลตามมาตรฐานสากล',
      imgLabel: 'ภาพระบบ AI & Security (650×350)'
    },
    facerec: {
      tag: 'ระบบจดจำใบหน้าอัจฉริยะด้วย AI',
      title: 'Face Recognition',
      desc: 'ระบบสแกนและยืนยันตัวตนด้วยใบหน้าความแม่นยำสูง ประมวลผลภายในเสี้ยววินาที สำหรับระบบลงเวลาเข้า-ออกงาน การควบคุมการเข้าออกอาคาร และการยกระดับความปลอดภัยในองค์กร',
      imgLabel: 'ภาพระบบ Face Recognition (650×350)'
    },
    cctv: {
      tag: 'ระบบกล้องวงจรปิดอัจฉริยะวิเคราะห์ภาพ',
      title: 'CCTV',
      desc: 'ติดตั้งและวางระบบกล้องวงจรปิดอัจฉริยะที่มาพร้อม AI Video Analytics ตรวจจับความผิดปกติ นับจำนวนคน แจ้งเตือนเหตุฉุกเฉิน และดูภาพย้อนหลังผ่านคลาวด์ได้ทุกที่ทุกเวลา',
      imgLabel: 'ภาพระบบ Smart CCTV (650×350)'
    },
    rpa: {
      tag: 'ระบบอัตโนมัติลดงานซ้ำซ้อนด้วยซอฟต์แวร์โรบอต',
      title: 'RPA (Robotic Process Automation)',
      desc: 'เปลี่ยนงานเอกสารและงานคีย์ข้อมูลที่ทำซ้ำๆ ให้ทำงานอัตโนมัติด้วย Bot อัจฉริยะ ลดความผิดพลาดจากมนุษย์ ทำงานได้ตลอด 24 ชั่วโมง และเพิ่มความรวดเร็วในการประมวลผลข้อมูล',
      imgLabel: 'ภาพการทำงานของระบบ RPA (650×350)'
    },
    hwsw: {
      tag: 'จัดหาและติดตั้งอุปกรณ์ฮาร์ดแวร์และซอฟต์แวร์ลิขสิทธิ์',
      title: 'Hardware & Software Solution',
      desc: 'บริการจัดหา ติดตั้ง และดูแลบำรุงรักษาเครื่องเซิร์ฟเวอร์ ระบบเครือข่าย คอมพิวเตอร์องค์กร รวมถึงซอฟต์แวร์ลิขสิทธิ์แท้แบบครบวงจร พร้อมทีมซัพพอร์ตมืออาชีพ',
      imgLabel: 'ภาพโซลูชัน Hardware & Software (650×350)'
    }
  };

  const serviceTabs = document.querySelectorAll('[data-service-tab]');
  if (serviceTabs.length > 0) {
    serviceTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        serviceTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const key = tab.getAttribute('data-service-tab');
        const data = serviceData[key];
        if (!data) return;

        document.getElementById('srv-eyebrow').textContent = data.tag;
        document.getElementById('srv-title').textContent = data.title;
        document.getElementById('srv-desc').textContent = data.desc;
        document.getElementById('srv-img').textContent = data.imgLabel;
      });
    });

    const urlParams = new URLSearchParams(window.location.search);
    const srv = urlParams.get('service');
    if (srv && serviceData[srv]) {
      const targetTab = document.querySelector(`[data-service-tab="${srv}"]`);
      if (targetTab) targetTab.click();
    }
  }
});