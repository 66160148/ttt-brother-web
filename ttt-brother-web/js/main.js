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

  // 2. Mobile Menu Toggle & Dropdown Touch Support
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });
  }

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
      tag: 'ระบบวางแผนการผลิตและทรัพยากร',
      title: 'PMRP',
      desc: 'ระบบบริหารงานผลิตและวางแผนความต้องการวัสดุ (Production & Material Requirements Planning) ช่วยคำนวณวัตถุดิบ วางแผนกำลังการผลิต และลดต้นทุนคงคลังแบบเรียลไทม์',
      imgLabel: 'ภาพหน้าจอระบบ PMRP (650×350)',
      features: [
        { num: '01', title: 'วางแผนการผลิตอัตโนมัติ (MPS)', desc: 'คำนวณตารางการผลิตให้สอดคล้องกับยอดสั่งซื้อและกำลังการผลิตจริง' },
        { num: '02', title: 'คำนวณวัตถุดิบ (MRP)', desc: 'ประมวลผลสูตรการผลิต (BOM) เพื่อสั่งซื้อวัตถุดิบได้แม่นยำไม่ขาดไม่เกิน' },
        { num: '03', title: 'ติดตามสถานะหน้างานแบบ Real-time', desc: 'ตรวจสอบความคืบหน้าของแต่ละ Lot การผลิตผ่านหน้าจอ Dashboard' },
        { num: '04', title: 'บริหารคลังสินค้าและ Lot/Serial', desc: 'ควบคุมการรับ-เบิกจ่ายสินค้า พร้อมระบบตรวจสอบย้อนกลับได้ทุกขั้นตอน' },
        { num: '05', title: 'วิเคราะห์ต้นทุนการผลิตจริง', desc: 'เปรียบเทียบต้นทุนมาตรฐานกับต้นทุนจริงเพื่อเพิ่มกำไรให้ธุรกิจ' },
        { num: '06', title: 'เชื่อมต่อระบบบัญชีและ ERP', desc: 'ส่งออกข้อมูลบัญชีและการเงินอัตโนมัติ ลดการคีย์ข้อมูลซ้ำซ้อน' },
        { num: '07', title: 'รายงานวิเคราะห์ผู้บริหาร (BI)', desc: 'สรุป KPI ประสิทธิภาพเครื่องจักรและพนักงานในคลิกเดียว' }
      ]
    },
    spaceship: {
      tag: 'ระบบจัดการคลังสินค้าและโลจิสติกส์',
      title: 'TTT Space Ship',
      desc: 'แพลตฟอร์มบริหารจัดการคลังสินค้าอัจฉริยะ (WMS) รองรับการสแกนบาร์โค้ด จัดสรรพื้นที่จัดเก็บ และเชื่อมต่อขนส่งชั้นนำครบวงจร',
      imgLabel: 'ภาพหน้าจอระบบ TTT Space Ship (650×350)',
      features: [
        { num: '01', title: 'Smart Location Mapping', desc: 'ระบุตำแหน่งจัดเก็บสินค้าในคลังได้อย่างแม่นยำ ค้นหาเจอรวดเร็ว' },
        { num: '02', title: 'Barcode & QR Scanning', desc: 'รองรับการยิงบาร์โค้ดผ่านมือถือและ Handheld ลดความผิดพลาด 99%' },
        { num: '03', title: 'ระบบแพ็คและออกใบปะหน้าอัตโนมัติ', desc: 'เชื่อมต่อ API ขนส่งชั้นนำ พิมพ์ใบปะหน้าและติดตามพัสดุได้ทันที' },
        { num: '04', title: 'แจ้งเตือนสินค้าใกล้หมดอายุ (FEFO)', desc: 'จัดลำดับการเบิกจ่ายตามวันหมดอายุ ลดการสูญเสียของสต็อก' },
        { num: '05', title: 'รองรับหลายคลังสินค้า (Multi-Warehouse)', desc: 'ดูสต็อกรวมและโอนย้ายสินค้าระหว่างสาขาได้แบบเรียลไทม์' },
        { num: '06', title: 'ระบบตรวจนับสต็อกออนไลน์', desc: 'ทำ Cycle Count โดยไม่ต้องปิดคลังสินค้า' },
        { num: '07', title: 'Dashboard สรุปยอดเข้า-ออกรายวัน', desc: 'เห็นความเคลื่อนไหวของสินค้าขายดีและสินค้าค้างสต็อกชัดเจน' }
      ]
    },
    hwss: {
      tag: 'ระบบจัดการงานซ่อมบำรุงและทรัพย์สิน',
      title: 'HWSS',
      desc: 'ระบบบริหารจัดการงานซ่อมบำรุงเครื่องจักรและอุปกรณ์ (Hardware & Maintenance Service System) ช่วยวางแผน Preventive Maintenance ลดปัญหาเครื่องจักรหยุดชะงัก',
      imgLabel: 'ภาพหน้าจอระบบ HWSS (650×350)',
      features: [
        { num: '01', title: 'แจ้งซ่อมออนไลน์ผ่าน QR Code', desc: 'สแกนที่ตัวเครื่องจักรเพื่อเปิดใบแจ้งซ่อมพร้อมแนบรูปภาพได้ทันที' },
        { num: '02', title: 'ตารางซ่อมบำรุงเชิงป้องกัน (PM)', desc: 'แจ้งเตือนอัตโนมัติเมื่อถึงรอบตรวจเช็กเครื่องจักรตามระยะเวลา' },
        { num: '03', title: 'ประวัติการซ่อมและอะไหล่', desc: 'บันทึกประวัติการเปลี่ยนอะไหล่และค่าใช้จ่ายรายเครื่องครบถ้วน' },
        { num: '04', title: 'บริหารคลังอะไหล่ซ่อมบำรุง', desc: 'ตัดสต็อกอะไหล่อัตโนมัติเมื่อปิดใบงานซ่อม พร้อมแจ้งเตือนจุดสั่งซื้อ' },
        { num: '05', title: 'มอบหมายงานช่างและติดตาม SLA', desc: 'จัดคิวงานทีมช่างและวัดระยะเวลาการแก้ไขปัญหาอย่างเป็นระบบ' },
        { num: '06', title: 'ทะเบียนทรัพย์สินองค์กร', desc: 'จัดเก็บข้อมูลการรับประกัน ค่าเสื่อมราคา และผู้รับผิดชอบอุปกรณ์' },
        { num: '07', title: 'รายงานวิเคราะห์ Downtime', desc: 'วิเคราะห์สาเหตุการเสียบ่อยเพื่อวางแผนปรับปรุงประสิทธิภาพเครื่องจักร' }
      ]
    },
    '2hand': {
      tag: 'แพลตฟอร์มซื้อขายสินค้ามือสองครบวงจร',
      title: '2Hand To You',
      desc: 'ระบบบริหารจัดการร้านค้าและมาร์เก็ตเพลสสินค้ามือสอง ครอบคลุมการประเมินราคา การรับซื้อ การตรวจสภาพสินค้า และการขายหน้าร้าน-ออนไลน์',
      imgLabel: 'ภาพหน้าจอระบบ 2Hand To You (650×350)',
      features: [
        { num: '01', title: 'ระบบประเมินราคาและรับซื้อ', desc: 'บันทึกประวัติผู้ขาย ถ่ายรูปสภาพสินค้า และออกใบรับซื้อตามกฎหมาย' },
        { num: '02', title: 'จัดเกรดและตรวจเช็กคุณภาพ (QC)', desc: 'กำหนดมาตรฐานสภาพสินค้าแต่ละชิ้นก่อนนำขึ้นขายจริง' },
        { num: '03', title: 'บริหารสต็อกสินค้าเฉพาะชิ้น (Unique SKU)', desc: 'จัดการสินค้าที่มีชิ้นเดียวในโลกพร้อมรูปถ่ายจริงของสินค้านั้น' },
        { num: '04', title: 'ระบบขายหน้าร้าน POS และออนไลน์', desc: 'ซิงค์สต็อกหน้าร้านและหน้าเว็บไซต์อัตโนมัติ ป้องกันการขายซ้ำ' },
        { num: '05', title: 'ระบบฝากขายและแบ่งส่วนแบ่งรายได้', desc: 'คำนวณค่าคอมมิชชันและยอดโอนคืนเจ้าของสินค้าอัตโนมัติ' },
        { num: '06', title: 'ระบบสมาชิกและสะสมแต้ม', desc: 'สร้างฐานลูกค้าประจำด้วยโปรโมชันและระบบแลกคะแนน' },
        { num: '07', title: 'รายงานกำไร-ขาดทุนรายชิ้น', desc: 'ทราบต้นทุนรับซื้อ ค่าซ่อมปรับสภาพ และกำไรสุทธิของสินค้าทุกชิ้น' }
      ]
    },
    smartclinic: {
      tag: 'ระบบบริหารจัดการคลินิกและสถานพยาบาล',
      title: 'SmartClinic',
      desc: 'ซอฟต์แวร์บริหารคลินิกยุคใหม่ ครบจบตั้งแต่ระบบนัดหมาย เวชระเบียนอิเล็กทรอนิกส์ (EMR) การจ่ายยา การคิดเงิน ไปจนถึงระบบ CRM ดูแลคนไข้',
      imgLabel: 'ภาพหน้าจอระบบ SmartClinic (650×350)',
      features: [
        { num: '01', title: 'ระบบนัดหมายและจัดการคิวอัจฉริยะ', desc: 'จองคิวออนไลน์ แจ้งเตือนผ่าน LINE และแสดงสถานะคิวหน้าห้องตรวจ' },
        { num: '02', title: 'เวชระเบียนอิเล็กทรอนิกส์ (EMR)', desc: 'บันทึกประวัติการรักษา ภาพถ่ายก่อน-หลัง และผลตรวจอย่างปลอดภัย' },
        { num: '03', title: 'ระบบห้องยาและตัดสต็อกยาอัตโนมัติ', desc: 'พิมพ์ฉลากยาอัตโนมัติ พร้อมแจ้งเตือนยาหมดอายุและประวัติการแพ้ยา' },
        { num: '04', title: 'บริหารคอร์สความงามและแพ็กเกจ', desc: 'ติดตามจำนวนครั้งคงเหลือ การตัดคอร์ส และค่าคอมมิชชันแพทย์/พนักงาน' },
        { num: '05', title: 'ระบบออกใบเสร็จและใบรับรองแพทย์', desc: 'รองรับการชำระเงินทุกรูปแบบและออกเอกสารมาตรฐานได้ในคลิกเดียว' },
        { num: '06', title: 'ระบบ CRM ติดตามอาการหลังรักษา', desc: 'ส่งข้อความดูแลคนไข้อัตโนมัติเมื่อถึงกำหนดนัดติดตามผล' },
        { num: '07', title: 'รองรับหลายสาขา (Multi-Branch)', desc: 'ดูยอดขายและข้อมูลคนไข้ข้ามสาขาได้แบบเรียลไทม์' }
      ]
    },
    saveyang: {
      tag: 'ระบบบริหารจัดการร้านยางและศูนย์บริการรถยนต์',
      title: 'SaveYang',
      desc: 'ระบบจัดการศูนย์บริการยางรถยนต์และอู่ซ่อมบำรุง ครบครันด้วยระบบค้นหาขนาดยาง ประวัติการซ่อมรถลูกค้า การรับประกันยาง และระบบแจ้งเตือนเช็กระยะ',
      imgLabel: 'ภาพหน้าจอระบบ SaveYang (650×350)',
      features: [
        { num: '01', title: 'ค้นหายางตามรุ่นรถและขนาดยาง', desc: 'เช็กสต็อกยางตามหน้ากว้าง ซีรีส์ ขอบ และปีผลิต (DOT) ได้ทันที' },
        { num: '02', title: 'บันทึกประวัติการซ่อมตามทะเบียนรถ', desc: 'เก็บข้อมูลเลขไมล์ รายการเปลี่ยนอะไหล่ และประวัติการตั้งศูนย์ถ่วงล้อ' },
        { num: '03', title: 'ระบบรับประกันยางและเคลมสินค้า', desc: 'ออกใบรับประกันดิจิทัลพร้อมเงื่อนไขการดูแลหลังการขาย' },
        { num: '04', title: 'แจ้งเตือนสลับยางและเช็กระยะ', desc: 'ส่ง SMS หรือ LINE แจ้งเตือนลูกค้าเมื่อครบกำหนด 10,000 กม.' },
        { num: '05', title: 'บริหารสต็อกยางและอะไหล่รถยนต์', desc: 'แยกสต็อกตามยี่ห้อ รุ่น และสัปดาห์ที่ผลิต ป้องกันยางค้างปี' },
        { num: '06', title: 'ระบบใบเสนอราคาและใบกำกับภาษี', desc: 'ออกเอกสารสำหรับลูกค้าทั่วไปและลูกค้าบริษัท/ฟลีทรถยนต์ได้รวดเร็ว' },
        { num: '07', title: 'รายงานสรุปยอดขายและค่าแรงช่าง', desc: 'แยกสัดส่วนรายได้ค่าสินค้าและค่าบริการ พร้อมคำนวณค่าคอมมิชชัน' }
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