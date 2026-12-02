# Network & Cloud Lab

Network Management and Cloud Application Development · วิศวกรรมคอมพิวเตอร์ · RMUTI KKC

เว็บรายวิชาภาคปฏิบัติสำหรับนักศึกษาปริญญาตรี ใช้แดชบอร์ดสถานะบริการห้องแล็บเป็นโจทย์ต่อเนื่อง 3 สัปดาห์ รวม 9 ชั่วโมง

- สัปดาห์ 1 อ่าน DNS, TCP และ TLS ใน Wireshark แล้วตรวจ HTTP ในเบราว์เซอร์
- สัปดาห์ 2 สร้างแดชบอร์ดด้วย JavaScript และข้อมูล JSON จำลอง
- สัปดาห์ 3 เผยแพร่บน GitHub Pages และวิเคราะห์คำขอที่ได้ 404

## เปิดทดสอบบนเครื่อง

จากรากของ repo ให้รัน `node starter/serve.mjs docs` แล้วเปิด `http://localhost:4173/`

เว็บบทเรียนใช้ HTML, CSS และ JavaScript แบบ static หน้าแรกใช้ React Bits Gradient Waves ในส่วนพื้นหลัง ต้นฉบับ Starter อยู่ใน `starter/` ส่วนไฟล์ที่เว็บแจกให้นักศึกษาอยู่ใน `docs/downloads/`

## แก้ไขพื้นหลังหรือฟอนต์

รัน `npm ci` แล้วใช้ `npm run build` เพื่อสร้างไฟล์ใน `docs/assets/` จากนั้น commit ผล build เพื่อให้ GitHub Pages เผยแพร่จาก `/docs` ได้โดยตรง แก้ค่าพื้นหลังได้ใน `src/hero.jsx`

เว็บใช้ [Gradient Waves จาก React Bits](https://reactbits.dev/backgrounds/gradient-waves) และฟอนต์ [IBM Plex](https://github.com/IBM/plex) ไฟล์สัญญาอนุญาตอยู่ใน `docs/licenses/`

## เผยแพร่เว็บรายวิชา

ใน GitHub ไปที่ **Settings → Pages** เลือก **Deploy from a branch** แล้วเลือก branch **main** และโฟลเดอร์ **/docs** จากนั้นกด **Save**

URL ของเว็บรายวิชาเมื่อเผยแพร่สำเร็จคือ [noravitkamsing.github.io/lab4-network-cloud-lab](https://noravitkamsing.github.io/lab4-network-cloud-lab/)

## ไฟล์แล็บ

- `lab-network.pcapng` เป็นข้อมูลจำลองสำหรับฝึกอ่าน DNS query/response, TCP three-way handshake และ TLS Client Hello ใช้ชื่อ `lab.example.test` กับ IP สำหรับเอกสารตัวอย่าง
- `starter.zip` บรรจุต้นฉบับใน `starter/` เมื่ออัปเดตต้นฉบับ ให้สร้าง ZIP ใหม่ด้วย `Compress-Archive -Path starter/* -DestinationPath docs/downloads/starter.zip -Force` จากรากของ repo
- เดโมใช้ข้อมูลสถานะจำลอง แต่ส่งคำขอ HTTP จริงทั้งสำหรับไฟล์ JSON และกรณี 404
