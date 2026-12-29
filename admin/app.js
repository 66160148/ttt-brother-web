const STORAGE_KEY = 'ttt_brother_admin_full_v2';

const DEFAULT_DATA = {
  articles: [
    { id: 1, title: 'AI Agent จริง หรือแค่เปลี่ยนชื่อระบบเดิมให้ดูฉลาดขึ้น? (Agent Washing)', category: 'TTT IT NEWs', summary: 'ก่อนลงทุนซื้อระบบที่บอกว่ามี AI Agent อย่าเพิ่งตัดสินใจจากคำโฆษณา! รู้จัก “Agent Washing” พร้อม 5 คำถามเช็กก่อนซื้อ', content: 'เนื้อหาบทความฉบับเต็ม...', image: '../images/image1.jpg', date: '2026-12-24', status: 'เผยแพร่' },
    { id: 2, title: 'อุปกรณ์มีครบ แต่หาไม่เจอทุกครั้งที่จะใช้ - UNAi Asset Tracking', category: 'TTT Product', summary: 'หมดปัญหาเรื่องการค้นหาอุปกรณ์ด้วย UNAi (อยู่ไหน) ระบบติดตามและบริหารจัดการทรัพย์สินภายในอาคารผ่าน Bluetooth Tag', content: 'รายละเอียดการใช้งานระบบ UNAi...', image: '../images/image2.jpg', date: '2026-12-18', status: 'เผยแพร่' },
    { id: 3, title: 'บริหารคลังสินค้าให้แม่นยำด้วย TTT SpaceShip ครบจบในระบบเดียว', category: 'Warehouse & Logistics', summary: 'เทคนิคการจัดการสต็อกสินค้า เข้า-ออก และตรวจสอบสถานะคงคลังอย่างเป็นระบบเพื่อลดข้อผิดพลาด', content: 'เจาะลึกขั้นตอนการวางระบบคลังสินค้า...', image: '', date: '2026-12-15', status: 'ฉบับร่าง' }
  ],
  cases: [
    { id: 1, title: 'ยกระดับการวางแผนการผลิตโรงงานชิ้นส่วนยานยนต์ด้วย PMRP', product: 'PMRP', client: 'บจก. นำชัยอุตสาหกรรม', summary: 'ลดปัญหาของขาด-ของเกินในคลังวัตถุดิบ และตรวจสอบสถานะ Lot การผลิตได้แบบเรียลไทม์', image: '', date: '2026-12-10', status: 'เผยแพร่' },
    { id: 2, title: 'บริหารจัดการคลังสินค้าและพัสดุครบวงจรด้วย TTT SpaceShip', product: 'TTT SpaceShip', client: 'บจก. รุ่งเรืองโลจิสติกส์', summary: 'ติดตามสถานะสินค้าเข้า-ออกแม่นยำ ลดเวลาตรวจนับสต็อกประจำเดือน', image: '', date: '2026-11-28', status: 'เผยแพร่' },
    { id: 3, title: 'จัดตารางเวรบุคลากรทางการแพทย์อัตโนมัติด้วย HWSS', product: 'HWSS', client: 'โรงพยาบาลเอกชนในกรุงเทพฯ', summary: 'ลดภาระการจัดตารางเวรด้วยมือ และกระจายภาระงานอย่างเป็นธรรม', image: '', date: '2026-11-12', status: 'ฉบับร่าง' }
  ],
  products: [
    { id: 1, code: '01', name: 'PMRP', desc: 'ระบบบริหารการผลิตและวัตถุดิบ', status: 'เผยแพร่' },
    { id: 2, code: '02', name: 'TTT SpaceShip', desc: 'ระบบบริหารคลังสินค้าและโลจิสติกส์', status: 'เผยแพร่' },
    { id: 3, code: '03', name: 'HWSS', desc: 'ระบบจัดตารางเวรบุคลากรทางการแพทย์', status: 'เผยแพร่' },
    { id: 4, code: '04', name: '2HandToYou', desc: 'สินค้ามือสองครบวงจร', status: 'เผยแพร่' },
    { id: 5, code: '05', name: 'SmartClinic', desc: 'ระบบบริหารจัดการคลินิก', status: 'เผยแพร่' },
    { id: 6, code: '06', name: 'SaveYang', desc: 'ระบบจัดการยางรถบรรทุกและการซ่อมบำรุง', status: 'เผยแพร่' }
  ],
  services: [
    { id: 1, name: 'IT Consulting', desc: 'ให้คำปรึกษาและวางกลยุทธ์ด้านไอที', status: 'เผยแพร่' },
    { id: 2, name: 'IT Outsource', desc: 'จัดหาบุคลากรผู้เชี่ยวชาญด้านไอที', status: 'เผยแพร่' },
    { id: 3, name: 'AI & Security', desc: 'โซลูชัน AI และความปลอดภัยไซเบอร์', status: 'เผยแพร่' },
    { id: 4, name: 'Face Recognition', desc: 'ระบบสแกนและจดจำใบหน้าอัจฉริยะ', status: 'เผยแพร่' },
    { id: 5, name: 'CCTV', desc: 'ระบบกล้องวงจรปิดอัจฉริยะวิเคราะห์ภาพ', status: 'เผยแพร่' },
    { id: 6, name: 'RPA', desc: 'ระบบอัตโนมัติลดงานซ้ำซ้อนด้วยโรบอต', status: 'เผยแพร่' },
    { id: 7, name: 'Hardware & Software Solution', desc: 'จัดหาและติดตั้งระบบฮาร์ดแวร์และซอฟต์แวร์', status: 'เผยแพร่' }
  ],
  careers: [
    { id: 1, title: 'Senior Full-stack Developer', department: 'Engineering', type: 'Full-time', location: 'บางซื่อ, กทม. (Hybrid)', salary: 'ตามตกลง / ประสบการณ์', summary: 'พัฒนาเว็บแอปพลิเคชันและระบบหลังบ้านสำหรับโปรดักส์หลักของ TTT Brother', requirements: '- ประสบการณ์ JavaScript / TypeScript\n- คุ้นเคยกับ REST API และฐานข้อมูล', status: 'เปิดรับสมัคร' },
    { id: 2, title: 'System Analyst (SA)', department: 'Product & Consulting', type: 'Full-time', location: 'บางซื่อ, กทม.', salary: 'ตามตกลง / ประสบการณ์', summary: 'เก็บ Requirement หน้างานลูกค้าและออกแบบ Workflow ระบบ PMRP / SmartClinic', requirements: '- วิเคราะห์กระบวนการทำงานทางธุรกิจได้\n- สื่อสารประสานงานได้ดี', status: 'เปิดรับสมัคร' },
    { id: 3, title: 'UX/UI Designer', department: 'Design', type: 'Full-time', location: 'Hybrid', salary: 'ตามตกลง / ประสบการณ์', summary: 'ออกแบบหน้าจอเว็บไซต์และระบบ SaaS ให้ใช้งานง่ายและทันสมัย', requirements: '- ใช้งาน Figma ได้คล่องแคล่ว\n- มี Portfolio งานออกแบบ Web/App', status: 'ปิดรับสมัคร' }
  ],
  applicants: [],
  demos: [],
  profile: {
    name: 'Admin Mile',
    email: 'admin@tttbrother.com',
    phone: '085-818-8910',
    role: 'Super Admin',
    avatar: ''
  },
  settings: {
    companyEn: 'TTT Brother Co., Ltd.',
    companyTh: 'บริษัท ทีทีที บราเธอร์ จำกัด',
    phone: '085-818-8910',
    email: 'n.teewin@tttbrother.com',
    address: '711/1-3 ถ.ประชาราษฎร์สาย 1 แขวงบางซื่อ เขตบางซื่อ กทม. 10800',
    lineUrl: 'https://lin.ee/XN5Pakl',
    fbUrl: 'https://www.facebook.com/TTTBrother',
    tiktokUrl: 'https://www.tiktok.com/@tttbrother.official'
  },
  activities: []
};

let state = loadState();
if (!state.profile) {
  state.profile = JSON.parse(JSON.stringify(DEFAULT_DATA.profile));
}
let modalState = { type: null, id: null, imageData: '' };

function request(method, url, data) {
  const x = new XMLHttpRequest();
  x.open(method, url, false);
  if (data) x.setRequestHeader('Content-Type', 'application/json');
  x.send(data ? JSON.stringify(data) : null);
  if (x.status === 401) location.href = 'login.html';
  const out = JSON.parse(x.responseText || '{}');
  if (x.status >= 400) { alert(out.error || 'บันทึกไม่สำเร็จ'); throw new Error(out.error); }
  return out;
}

function loadState() {
  const r = request('GET', '/api/state');
  return { ...JSON.parse(JSON.stringify(DEFAULT_DATA)), ...(r.content || {}), demos: r.demos, applicants: r.applicants };
}

function saveState(activityMsg) {
  if (activityMsg) {
    const timeStr = new Date().toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' });
    state.activities.unshift({ text: activityMsg, time: timeStr });
    state.activities = state.activities.slice(0, 6);
  }
  const { demos, applicants, ...content } = state;
  request('PUT', '/api/content', content);
  refreshView();
}

function refreshView() {
  renderBadges();
  renderTopbarProfile();
  if (typeof window.renderPage === 'function') window.renderPage();
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, s => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[s]));
}
function formatDateTH(dateStr) {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString('th-TH', { day: '2-digit', month: 'short', year: 'numeric' });
}
function statusPill(status) {
  if (['เผยแพร่', 'เปิดรับสมัคร', 'นัดหมายแล้ว', 'นัดสัมภาษณ์'].includes(status)) return `<span class="pill published">● ${escapeHtml(status)}</span>`;
  if (['รอติดต่อกลับ', 'รอตรวจสอบ'].includes(status)) return `<span class="pill pending">● ${escapeHtml(status)}</span>`;
  if (status === 'ไม่ผ่านคัดเลือก') return `<span class="pill rejected">● ${escapeHtml(status)}</span>`;
  return `<span class="pill draft">● ${escapeHtml(status)}</span>`;
}
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}
const iconEdit = () => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>';
const iconTrash = () => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>';


function renderTopbarProfile() {
  const p = state.profile || DEFAULT_DATA.profile;
  const profiles = document.querySelectorAll('.admin-profile');
  profiles.forEach(el => {
    const initials = (p.name || 'AD').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    const avatarHtml = p.avatar
      ? `<img src="${escapeHtml(p.avatar)}" alt="avatar" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
      : escapeHtml(initials);
    el.innerHTML = `<div class="avatar" style="overflow:hidden;padding:0;">${avatarHtml}</div><span>${escapeHtml(p.name)}</span>`;
    el.style.cursor = 'pointer';
    el.title = 'แก้ไขโปรไฟล์';
    el.onclick = () => { location.href = 'profile.html'; };
  });
}

function renderBadges() {
  const map = {
    'badge-articles': state.articles.length,
    'badge-cases': state.cases.length,
    'badge-careers': state.careers.filter(c => c.status === 'เปิดรับสมัคร').length,
    'badge-applicants': state.applicants.filter(a => a.status === 'รอตรวจสอบ').length,
    'badge-demos': state.demos.filter(d => d.status === 'รอติดต่อกลับ').length
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}

function updateStatus(collection, id, newStatus, label) {
  const item = state[collection].find(x => x.id === id);
  if (!item) return;
  if (collection === 'demos' || collection === 'applicants') request('PATCH', `/api/${collection}/${id}`, { status: newStatus });
  item.status = newStatus;
  saveState(`อัปเดตสถานะ${label}ของ ${item.name || item.company} เป็น ${newStatus}`);
  showToast('อัปเดตสถานะเรียบร้อยแล้ว');
}

function deleteItem(collection, id, label) {
  if (!confirm(`ยืนยันการลบ${label}รายการนี้?`)) return;
  const item = state[collection].find(x => x.id === id);
  if (collection === 'demos' || collection === 'applicants') request('DELETE', `/api/${collection}/${id}`);
  state[collection] = state[collection].filter(x => x.id !== id);
  saveState(`ลบ${label}: ${item ? item.title || item.name || item.company : ''}`);
  showToast(`ลบ${label}เรียบร้อยแล้ว`);
}

function openModal(type, id = null) {
  modalState = { type, id, imageData: '' };
  const titleEl = document.getElementById('modalTitle');
  const bodyEl = document.getElementById('modalBody');
  const today = new Date().toISOString().split('T')[0];

  if (type === 'article') {
    const item = id ? state.articles.find(a => a.id === id) : null;
    modalState.imageData = item?.image || '';
    titleEl.textContent = item ? 'แก้ไขบทความ' : 'เพิ่มบทความใหม่';
    bodyEl.innerHTML = `
      <div class="form-group"><label>หัวข้อบทความ <span class="req">*</span></label><input type="text" class="form-control" name="title" required value="${escapeHtml(item?.title || '')}"></div>
      <div class="form-grid-2">
        <div class="form-group"><label>หมวดหมู่</label><select class="form-control" name="category">${['TTT IT NEWs','TTT Product','TTT Brother','Warehouse & Logistics','HWSS','SmartClinic'].map(c => `<option ${item?.category===c?'selected':''}>${c}</option>`).join('')}</select></div>
        <div class="form-group"><label>วันที่เผยแพร่</label><input type="date" class="form-control" name="date" value="${item?.date || today}"></div>
      </div>
      <div class="form-group"><label>คำโปรย / สรุปสั้นๆ <span class="req">*</span></label><textarea class="form-control" name="summary" required>${escapeHtml(item?.summary || '')}</textarea></div>
      <div class="form-group"><label>เนื้อหาบทความฉบับเต็ม</label><textarea class="form-control" name="content" style="min-height:120px;">${escapeHtml(item?.content || '')}</textarea></div>
      <div class="form-group"><label>สถานะ</label><select class="form-control" name="status"><option value="เผยแพร่" ${item?.status!=='ฉบับร่าง'?'selected':''}>เผยแพร่</option><option value="ฉบับร่าง" ${item?.status==='ฉบับร่าง'?'selected':''}>ฉบับร่าง</option></select></div>
      <div class="form-group"><label>รูปหน้าปกบทความ (แนะนำ 1000×1000 px)</label><label class="upload-box"><input type="file" accept="image/*" style="display:none;" onchange="handleImageUpload(event)"><div>คลิกเพื่ออัปโหลดรูปภาพจากเครื่อง</div><img id="uploadPreview" class="upload-preview" ${item?.image ? `src="${escapeHtml(item.image)}" style="display:block;"` : ''}></label></div>`;
  } else if (type === 'case') {
    const item = id ? state.cases.find(cs => cs.id === id) : null;
    modalState.imageData = item?.image || '';
    titleEl.textContent = item ? 'แก้ไขผลงาน / กรณีศึกษา' : 'เพิ่มผลงาน / กรณีศึกษาใหม่';
    bodyEl.innerHTML = `
      <div class="form-group"><label>ชื่อผลงาน / กรณีศึกษา <span class="req">*</span></label><input type="text" class="form-control" name="title" required value="${escapeHtml(item?.title || '')}"></div>
      <div class="form-grid-2">
        <div class="form-group"><label>ระบบที่เกี่ยวข้อง</label><select class="form-control" name="product">${['PMRP','TTT SpaceShip','HWSS','2HandToYou','SmartClinic','SaveYang','IT & AI Service'].map(p => `<option ${item?.product===p?'selected':''}>${p}</option>`).join('')}</select></div>
        <div class="form-group"><label>ชื่อบริษัทลูกค้า</label><input type="text" class="form-control" name="client" value="${escapeHtml(item?.client || '')}"></div>
      </div>
      <div class="form-grid-2">
        <div class="form-group"><label>วันที่อัปเดต</label><input type="date" class="form-control" name="date" value="${item?.date || today}"></div>
        <div class="form-group"><label>สถานะ</label><select class="form-control" name="status"><option value="เผยแพร่" ${item?.status!=='ฉบับร่าง'?'selected':''}>เผยแพร่</option><option value="ฉบับร่าง" ${item?.status==='ฉบับร่าง'?'selected':''}>ฉบับร่าง</option></select></div>
      </div>
      <div class="form-group"><label>สรุปผลลัพธ์ของผลงาน <span class="req">*</span></label><textarea class="form-control" name="summary" required>${escapeHtml(item?.summary || '')}</textarea></div>
      <div class="form-group"><label>รูปภาพประกอบผลงาน</label><label class="upload-box"><input type="file" accept="image/*" style="display:none;" onchange="handleImageUpload(event)"><div>คลิกเพื่ออัปโหลดรูปภาพผลงาน</div><img id="uploadPreview" class="upload-preview" ${item?.image ? `src="${escapeHtml(item.image)}" style="display:block;"` : ''}></label></div>`;
  } else if (type === 'career') {
    const item = id ? state.careers.find(c => c.id === id) : null;
    titleEl.textContent = item ? 'แก้ไขตำแหน่งงาน' : 'เพิ่มตำแหน่งงานใหม่';
    bodyEl.innerHTML = `
      <div class="form-group"><label>ชื่อตำแหน่งงาน <span class="req">*</span></label><input type="text" class="form-control" name="title" required value="${escapeHtml(item?.title || '')}"></div>
      <div class="form-grid-2">
        <div class="form-group"><label>แผนก / ทีม</label><select class="form-control" name="department">${['Engineering','Product & Consulting','Design','Sales & Marketing','HR & Admin'].map(d => `<option ${item?.department===d?'selected':''}>${d}</option>`).join('')}</select></div>
        <div class="form-group"><label>รูปแบบงาน</label><select class="form-control" name="type">${['Full-time','Part-time','Contract','Internship'].map(t => `<option ${item?.type===t?'selected':''}>${t}</option>`).join('')}</select></div>
      </div>
      <div class="form-grid-2">
        <div class="form-group"><label>สถานที่ทำงาน</label><input type="text" class="form-control" name="location" value="${escapeHtml(item?.location || 'บางซื่อ, กทม. (Hybrid)')}"></div>
        <div class="form-group"><label>เงินเดือน / ผลตอบแทน</label><input type="text" class="form-control" name="salary" value="${escapeHtml(item?.salary || 'ตามตกลง / ประสบการณ์')}"></div>
      </div>
      <div class="form-group"><label>หน้าที่ความรับผิดชอบ <span class="req">*</span></label><textarea class="form-control" name="summary" required>${escapeHtml(item?.summary || '')}</textarea></div>
      <div class="form-group"><label>คุณสมบัติผู้สมัคร</label><textarea class="form-control" name="requirements">${escapeHtml(item?.requirements || '')}</textarea></div>
      <div class="form-group"><label>สถานะ</label><select class="form-control" name="status"><option value="เปิดรับสมัคร" ${item?.status!=='ปิดรับสมัคร'?'selected':''}>เปิดรับสมัคร</option><option value="ปิดรับสมัคร" ${item?.status==='ปิดรับสมัคร'?'selected':''}>ปิดรับสมัคร</option></select></div>`;
  } else if (type === 'product') {
    const item = id ? state.products.find(p => p.id === id) : null;
    titleEl.textContent = item ? 'แก้ไขโปรดักส์' : 'เพิ่มโปรดักส์ใหม่';
    bodyEl.innerHTML = `
      <div class="form-grid-2">
        <div class="form-group"><label>รหัสลำดับ</label><input type="text" class="form-control" name="code" value="${escapeHtml(item?.code || String(state.products.length + 1).padStart(2, '0'))}"></div>
        <div class="form-group"><label>สถานะ</label><select class="form-control" name="status"><option value="เผยแพร่" ${item?.status!=='ฉบับร่าง'?'selected':''}>เผยแพร่</option><option value="ฉบับร่าง" ${item?.status==='ฉบับร่าง'?'selected':''}>ฉบับร่าง</option></select></div>
      </div>
      <div class="form-group"><label>ชื่อโปรดักส์ <span class="req">*</span></label><input type="text" class="form-control" name="name" required value="${escapeHtml(item?.name || '')}"></div>
      <div class="form-group"><label>คำอธิบายสั้นๆ <span class="req">*</span></label><textarea class="form-control" name="desc" required>${escapeHtml(item?.desc || '')}</textarea></div>`;
  } else if (type === 'service') {
    const item = id ? state.services.find(s => s.id === id) : null;
    titleEl.textContent = item ? 'แก้ไขบริการ' : 'เพิ่มบริการใหม่';
    bodyEl.innerHTML = `
      <div class="form-group"><label>ชื่อบริการ <span class="req">*</span></label><input type="text" class="form-control" name="name" required value="${escapeHtml(item?.name || '')}"></div>
      <div class="form-group"><label>คำอธิบายสั้นๆ <span class="req">*</span></label><textarea class="form-control" name="desc" required>${escapeHtml(item?.desc || '')}</textarea></div>
      <div class="form-group"><label>สถานะ</label><select class="form-control" name="status"><option value="เผยแพร่" ${item?.status!=='ฉบับร่าง'?'selected':''}>เผยแพร่</option><option value="ฉบับร่าง" ${item?.status==='ฉบับร่าง'?'selected':''}>ฉบับร่าง</option></select></div>`;
  }
  document.getElementById('formModal').classList.add('show');
}

function closeModal() {
  const m = document.getElementById('formModal');
  if (m) m.classList.remove('show');
}

function handleImageUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    modalState.imageData = e.target.result;
    const preview = document.getElementById('uploadPreview');
    if (preview) { preview.src = modalState.imageData; preview.style.display = 'block'; }
  };
  reader.readAsDataURL(file);
}

function downloadCSV(filename, header, rows) {
  const csv = '\uFEFF' + [header, ...rows].map(r => r.map(v => `"${String(v || '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  a.download = filename;
  a.click();
}
function exportDemosCSV() {
  downloadCSV('ttt-demo-requests.csv', ['ชื่อผู้ติดต่อ','บริษัท','ระบบที่สนใจ','อีเมล','เบอร์โทร','วันที่ส่ง','สถานะ'],
    state.demos.map(d => [d.name, d.company, d.system, d.email, d.phone, d.date, d.status]));
}
function exportApplicantsCSV() {
  downloadCSV('ttt-job-applicants.csv', ['ชื่อผู้สมัคร','ตำแหน่งที่สมัคร','อีเมล','เบอร์โทร','Portfolio','วันที่สมัคร','สถานะ'],
    state.applicants.map(a => [a.name, a.role, a.email, a.phone, a.portfolio, a.date, a.status]));
}

function initAdminShell(activePage) {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    const items = [
      { group: 'เมนูหลัก', links: [
        { id: 'overview', href: 'overview.html', label: 'ภาพรวม', icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' }
      ]},
      { group: 'จัดการเนื้อหาเว็บไซต์', links: [
        { id: 'articles', href: 'articles.html', label: 'บทความ', badge: 'badge-articles', icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' },
        { id: 'cases', href: 'cases.html', label: 'ผลงาน / Case', badge: 'badge-cases', icon: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>' },
        { id: 'products', href: 'products.html', label: 'โปรดักส์ & บริการ', icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>' }
      ]},
      { group: 'งานบุคคล & ลูกค้า', links: [
        { id: 'careers', href: 'careers.html', label: 'ตำแหน่งงาน', badge: 'badge-careers', icon: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>' },
        { id: 'applicants', href: 'applicants.html', label: 'ใบสมัครงาน', badge: 'badge-applicants', icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
        { id: 'demos', href: 'demos.html', label: 'นัดหมาย Demo', badge: 'badge-demos', icon: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>' }
      ]},
      { group: 'ระบบ', links: [
        { id: 'settings', href: 'settings.html', label: 'ตั้งค่าเว็บไซต์', icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>' }
      ]}
    ];

    sidebar.innerHTML = `
      <div class="sidebar-brand">
        <div class="logo-box">
          <img src="../images/logo.png" alt="TTT" onerror="this.style.display='none'; this.parentElement.innerHTML='<strong style=\'color:#01408F;font-size:1.1rem;\'>TT</strong>';">
        </div>
        <div class="brand-info">
          <strong>TTT Brother Admin</strong>
          <span>ระบบจัดการหลังบ้าน</span>
        </div>
      </div>
      <nav class="nav-menu">
        ${items.map(g => `
          <div class="nav-group-label">${g.group}</div>
          ${g.links.map(l => `
            <a href="${l.href}" class="nav-btn ${activePage===l.id?'active':''}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${l.icon}</svg>
              <span>${l.label}</span>
              ${l.badge ? `<span class="nav-badge" id="${l.badge}">0</span>` : ''}
            </a>
          `).join('')}
        `).join('')}
      </nav>
      <div class="sidebar-footer">
        <a href="../index.html" target="_blank" class="nav-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          <span>ดูหน้าเว็บจริง</span>
        </a>
        <a href="login.html" onclick="request('POST', '/api/logout')" class="nav-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          <span>ออกจากระบบ</span>
        </a>
      </div>`;
  }

  const toggle = document.getElementById('mobileToggle');
  if (toggle && sidebar) toggle.addEventListener('click', () => sidebar.classList.toggle('open'));

  const search = document.getElementById('globalSearch');
  if (search) search.addEventListener('input', () => { if (typeof window.renderPage === 'function') window.renderPage(); });

  const form = document.getElementById('adminForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(this).entries());
      const { type, id, imageData } = modalState;
      const map = { article: ['articles','บทความ'], case: ['cases','ผลงาน'], career: ['careers','ตำแหน่งงาน'], product: ['products','โปรดักส์'], service: ['services','บริการ'] };
      const [col, label] = map[type];
      if (id) {
        const idx = state[col].findIndex(x => x.id === id);
        if (idx > -1) state[col][idx] = { ...state[col][idx], ...data, ...((type==='article'||type==='case') ? { image: imageData } : {}) };
        saveState(`แก้ไข${label}: ${data.title || data.name}`);
        showToast(`บันทึกการแก้ไข${label}เรียบร้อยแล้ว`);
      } else {
        state[col].unshift({ id: Date.now(), ...data, ...((type==='article'||type==='case') ? { image: imageData } : {}) });
        saveState(`เพิ่ม${label}ใหม่: ${data.title || data.name}`);
        showToast(`เพิ่ม${label}ใหม่เรียบร้อยแล้ว`);
      }
      closeModal();
    });
  }

  const modal = document.getElementById('formModal');
  if (modal) modal.addEventListener('click', e => { if (e.target.id === 'formModal') closeModal(); });

  renderBadges();
  renderTopbarProfile();
  if (typeof window.renderPage === 'function') window.renderPage();
}
