// js/articles-data.js
const THAI_MONTHS = {
  'ม.ค.': 0, 'ก.พ.': 1, 'มี.ค.': 2, 'เม.ย.': 3,
  'พ.ค.': 4, 'มิ.ย.': 5, 'ก.ค.': 6, 'ส.ค.': 7,
  'ก.ย.': 8, 'ต.ค.': 9, 'พ.ย.': 10, 'ธ.ค.': 11
};

function parseThaiDate(dateStr) {
  if (!dateStr) return 0;
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length < 3) return 0;
  const day = parseInt(parts[0], 10);
  const month = THAI_MONTHS[parts[1]] ?? 0;
  let year = parseInt(parts[2], 10);
  if (year > 2400) year -= 543;
  return new Date(year, month, day).getTime();
}

const ARTICLES = [
  { id: 'hwss-training', title: 'อยากไปอบรม ขอผ่านระบบได้เลย!', category: 'TTT Product', date: '23 ธ.ค. 2026', tag: 'HWSS', image: 'images/image3.jpg', description: 'HWSS ช่วยให้การขอเข้าฝึกอบรมเป็นเรื่องง่าย ผ่านฟีเจอร์ Personal Schedule Preference ยื่นคำร้องเอง อนุมัติผ่านระบบ และอัปเดตตารางเวรอัตโนมัติ' },
  { id: 'featured', title: 'AI Agent จริง หรือแค่เปลี่ยนชื่อระบบเดิมให้ดูฉลาดขึ้น?', category: 'TTT IT NEWs', date: '19 พ.ย. 2026', tag: 'IT News', image: 'images/image1.jpg', description: 'ก่อนลงทุนซื้อระบบที่บอกว่ามี AI Agent อย่าเพิ่งตัดสินใจจากคำโฆษณา! รู้จัก “Agent Washing” พร้อม 5 คำถามเช็กก่อนซื้อ' },
  { id: 'unai', title: 'อุปกรณ์มีครบ แต่หาไม่เจอทุกครั้งที่จะใช้', category: 'TTT Product', date: '21 ธ.ค. 2026', tag: 'PMRP', image: 'images/image2.jpg', description: 'หมดปัญหาเรื่องการค้นหาอุปกรณ์ด้วย UNAi (อยู่ไหน) ฟีเจอร์ Asset Tracking ระบบติดตามและบริหารจัดการทรัพย์สินภายในอาคาร' },
  { id: '1', title: 'บรรยากาศงาน TTT Sport Day 2026', category: 'TTT Brother', date: '10 ธ.ค. 2026', tag: 'TTT Sport day', image: '' },
  { id: '2', title: 'อัปเดตเทรนด์ AI และความปลอดภัยไซเบอร์', category: 'TTT IT NEWs', date: '8 ธ.ค. 2026', tag: 'IT News', image: '' },
  { id: '3', title: 'รู้จักระบบวางแผนการผลิต PMRP', category: 'TTT Product', date: '5 ธ.ค. 2026', tag: 'PMRP', image: '' },
  { id: '4', title: 'ทำไมธุรกิจยุคใหม่ถึงควรใช้ RPA', category: 'TTT IT NEWs', date: '2 ธ.ค. 2026', tag: 'IT News', image: '' },
  { id: '5', title: 'ทริป TTT Outing ประจำปี', category: 'TTT Brother', date: '28 พ.ย. 2026', tag: 'TTT Outing', image: '' },
  { id: '6', title: 'เทคโนโลยี Face Recognition ในองค์กร', category: 'TTT IT NEWs', date: '25 พ.ย. 2026', tag: 'IT News', image: '' },
  { id: '7', title: 'จัดการคลังสินค้าให้แม่นยำด้วย TTT SpaceShip', category: 'TTT Product', date: '20 พ.ย. 2026', tag: 'TTT SpaceShip', image: '' },
  { id: '8', title: 'วัฒนธรรมองค์กรและการทำงานของ TTT', category: 'TTT Brother', date: '15 พ.ย. 2026', tag: 'TTT Organization', image: '' },
  { id: '9', title: 'ฟีเจอร์ใหม่ระบบซ่อมบำรุง HWSS', category: 'TTT Product', date: '10 พ.ย. 2026', tag: 'HWSS', image: '' },
  { id: '10', title: 'เริ่มต้นขายสินค้ามือสองกับ 2HandToYou', category: 'TTT Product', date: '5 พ.ย. 2026', tag: '2HandToYou', image: '' },
  { id: '11', title: 'บริหารคลินิกครบวงจรด้วย SmartClinic', category: 'TTT Product', date: '1 พ.ย. 2026', tag: 'SmartClinic', image: '' },
  { id: '12', title: 'เพิ่มยอดขายร้านยางด้วยระบบ SaveYang', category: 'TTT Product', date: '28 ต.ค. 2026', tag: 'SaveYang', image: '' }
];

// เรียงจากวันที่ล่าสุด -> เก่าสุดเสมอ
ARTICLES.sort((a, b) => parseThaiDate(b.date) - parseThaiDate(a.date));