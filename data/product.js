export const products = [
  {
    id: 1,
    name: 'iPhone 17 Pro Max',
    price: 48900,
    description: 'มาพร้อมชิป A19 Pro และกล้องที่ทรงพลังที่สุด พร้อมความสามารถในการถ่ายภาพระดับโปรที่ไม่เคยมีมาก่อน',
    image: 'https://www.iternix.co.th/wp-content/uploads/2024/12/image-3.png',
    category: 'มือถือ',
    stock: 15,
    features: ['ชิป A19 Pro', 'กล้อง 48MP', 'ชาร์จไร้สายเร็ว', 'จอ ProMotion 120Hz']
  },
  {
    id: 2,
    name: '16-inch MacBook Pro M4 Max',
    price: 124900,
    description: 'น้ำหนักเบา ประสิทธิภาพสูง ทำงานได้ทั้งวัน ไม่ต้องกังวลเรื่องแบตเตอรี่',
    image: 'https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/mbp-og-202510?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1758663225828',
    category: 'คอมพิวเตอร์',
    stock: 8,
    features: ['ชิป M4 Max', 'RAM 36GB', 'SSD 1 TB', 'แบตเตอรี่ 24 ชม.']
  },
  {
    id: 3,
    name: 'AirPods Pro 3',
    price: 8490,
    description: 'การตัดเสียงรบกวนระดับพรีเมี่ยม เสียงคมชัด ใส่สบาย',
    image: 'https://helios-i.mashable.com/imagery/articles/06p5PGAjzDSZysaktotmIwr/hero-image.fill.size_1248x702.v1699805275.jpg',
    category: 'หูฟัง',
    stock: 25,
    features: ['ANC', 'Transparency Mode', 'ชาร์จไร้สาย', 'กันน้ำ IPX4']
  },
  {
    id: 4,
    name: '13-inch iPad Pro M5',
    price: 54900,
    description: 'iPad Pro ขับเคลื่อนด้วยชิป Apple M5 จึงมีประสิทธิภาพที่แรงสุดพลังเพื่อการทำงานที่ง่ายดายและเวิร์กโฟลว์ด้าน AI สุดล้ำ',
    image: 'https://www.istudio.store/cdn/shop/files/ipad-pro-13-in-m5-wifi-space-black-02_1b0c1cac-cfea-41f1-8d7e-01315169fc40.jpg?v=1760688984&width=1445',
    category: 'แท็บเล็ต',
    stock: 12,
    features: ['จอ 13 นิ้ว ', 'ชิป M5', 'รองรับ Apple Pencil', '5G']
  },
  {
    id: 5,
    name: 'Apple Watch Series 9',
    price: 14900,
    description: 'ติดตามสุขภาพ ฟิตเนส และการแจ้งเตือนต่างๆ ได้อย่างครบครัน',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400',
    category: 'สมาร์ทวอทช์',
    stock: 20,
    features: ['GPS', 'วัดออกซิเจน', 'ECG', 'กันน้ำ 50m']
  },
  {
    id: 6,
    name: 'Magic Keyboard',
    price: 3590,
    description: 'คีย์บอร์ดไร้สาย ดีไซน์สวยงาม พิมพ์สบาย เชื่อมต่อได้หลายอุปกรณ์',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
    category: 'อุปกรณ์เสริม',
    stock: 30,
    features: ['Bluetooth', 'แบตเตอรี่ 1 เดือน', 'ชาร์จ USB-C', 'ปุ่มกดนุ่ม']
  },
  {
    id: 7,
    name: 'NVIDIA GeForce RTX 5090',
    price: 70000,
    description: 'เป็นการ์ดจอระดับเรือธงรุ่นใหม่ล่าสุด (คาดว่าเปิดตัวต้นปี 2025) ที่ชูจุดเด่นหน่วยความจำ GDDR7 ขนาด 32GB ความเร็วสูง ออกแบบมาเพื่อประสิทธิภาพ AI, การเรนเดอร์กราฟิก และการเล่นเกมที่สมจริงที่สุดด้วย Tensor Cores รุ่นที่ 5 และ Ray Tracing Cores รุ่นที่ 4',
    image: 'https://www.nvidia.com/content/dam/en-zz/Solutions/geforce/graphic-cards/50-series/rtx-5090/geforce-rtx-5090-learn-more-og-1200x630.jpg',
    category: 'อุปกรณ์เสริม',
    stock: 30,
    features: ['สถาปัตยกรรม Blackwell', 'หน่วยความจำ 32GB GDDR7', 'ความเร็วแรม 28 Gbps', 'การเชื่อมต่อ PCIe 5.0 x16']
  },
  {
    id: 8,
    name: 'Apple Watch Ultra 3 Ocean Band Black',
    price: 29900,
    description: 'นาฬิกาสปอร์ตและการผจญภัยที่เหนือชั้นเรือนนี้สร้างมาให้ใช้งานได้ยาวนานด้วยตัวเรือนไทเทเนียมที่แกร่งสุดๆ และหน้าจอผลึกแซฟไฟร์ที่แข็งแรง ทั้งยังทนน้ำที่ระดับ 100 เมตร จึงเหมาะอย่างยิ่งสำหรับการว่ายน้ำ ดำน้ำ และกีฬาทางน้ำความเร็วสูง',
    image: 'https://www.istudio.store/cdn/shop/files/IMG-18081324_m_jpeg_1.jpg?v=1757477975&width=823',
    category: 'อุปกรณ์เสริม',
    stock: 30,
    features: ['ปุ่มนี้สามารถปรับแต่งได้ตามต้องการ', 'แบตเตอรี่อึด', 'สายชาร์จเร็วแบบแม่เหล็กเป็น USB-C สำหรับ Apple Watch', 'ปุ่มกดนุ่ม']
  },
  {
    id: 9,
    name: 'Magic Mouse',
    price: 2490,
    description: 'เมาส์ไร้สายผิวสัมผัส Multi-Touch ใช้งานลื่นไหล ดีไซน์มินิมอลเข้ากับโต๊ะทำงาน',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
    category: 'อุปกรณ์เสริม',
    stock: 45,
    features: ['Multi-Touch', 'ชาร์จซ้ำได้', 'เชื่อมต่ออัตโนมัติ', 'น้ำหนักเบา']
  },
  {
    id: 10,
    name: 'AirPods Pro (รุ่นที่ 2)',
    price: 8990,
    description: 'หูฟังตัดเสียงรบกวนอัจฉริยะ ให้คุณภาพเสียงระดับพรีเมียม พร้อมระบบเสียงตามตำแหน่ง',
    image: 'https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111851_sp880-airpods-Pro-2nd-gen.png',
    category: 'เครื่องเสียง',
    stock: 15,
    features: ['ตัดเสียงรบกวน (ANC)', 'กันน้ำ IPX4', 'เคสชาร์จ MagSafe', 'แบตเตอรี่ 6 ชม.']
  }
];