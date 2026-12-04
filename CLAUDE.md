# CLAUDE.md: แอปจดไอเดียของหม่ำ และหน้าจดของเหมย

ไฟล์นี้ให้ Claude Code อ่านก่อนเริ่มงานทุกครั้ง คุยกับเจ้าของงานเป็นภาษาไทย สั้น ง่าย ไม่ใช้ศัพท์เทคนิคถ้าไม่จำเป็น ในข้อความของแอปให้เรียกเจ้าของว่า "หม่ำ" แฟนชื่อ "เหมย"

## แอปคืออะไร
- แอปมือถือแบบ PWA ใช้ฟรี ไม่ต้องล็อกอิน เพิ่มลงหน้าจอโฮมแล้วเปิดเต็มจอ ใช้ออฟไลน์ได้
- หม่ำ: https://chengmumli.github.io/idea-notes-app/ (`index.html`) จดโน้ต รูป ลิงก์ #แท็ก แล้วกด "สรุป" ได้ 3 แบบ
  1. รายการไอเดีย (.md)
  2. บรีฟงานตัดต่อ (.md) หัวข้อตายตัว: เป้าหมาย, คลิปและไฟล์, สไตล์และตัวอย่าง, ขั้นตอน, คำถามที่ยังค้าง
  3. ตาราง Lark Base (.zip ที่มี .csv, rows.json, รูป, README-for-claude-code.md)
  ไฟล์ .md อยู่ใน .zip พร้อมโฟลเดอร์ `images/` ตัว .md ต้องเป็น markdown ธรรมดา ไม่ฝังรูป
- เหมย: https://chengmumli.github.io/idea-notes-app/meyy/ (`meyy/index.html`) ธีมชมพูน่ารัก หัวข้อใช้ฟอนต์ Mali กด "ส่งให้หม่ำ" เลือก #แท็ก หรือส่งทั้งหมด ได้ไฟล์ from-partner-*.zip ส่งทาง LINE หม่ำนำเข้าที่เมนู ⋯ > นำเข้าโน้ตจากแฟน / กู้คืน (id ซ้ำจะถูกข้าม)
- ทั้งสองหน้ามี: ปุ่ม # (เลือกแท็กล่าสุดหรือตั้งชื่อใหม่เอง ห้ามบังคับแท็กตายตัว), ตัวกรองแท็กและเวลา, แท็บ "บันทึกแล้ว" (หัวข้อตาม #แท็ก > หน้าอ่าน), กดค้างเพื่อแก้หรือลบ, สำรองและกู้คืน (.zip และ .json), ทำเครื่องหมายว่าสรุปแล้ว
- ซิงก์สดสองเครื่องแบบฟรีทำไม่ได้ จึงใช้วิธีส่ง .zip แทน หม่ำคนเดียวเป็นคนสรุปและสั่งบรีฟ

## โครงสร้าง repo
- ไม่มีขั้นตอน build ทุกหน้าเป็น HTML ไฟล์เดียวที่รวม CSS และ JS
- `index.html`, `meyy/index.html`, `sw.js` (service worker แบบ network-first สำหรับหน้า), `version.json`, `manifest.webmanifest` (มีใน meyy/ ด้วย), ไอคอน, `jszip.min.js` (ใช้ไฟล์ในเครื่อง ไม่ใช้ CDN)
- `netlify.toml` เป็นของเหลือ ไม่ได้ใช้
- โฮสต์ด้วย GitHub Pages: repo public, Settings > Pages > Deploy from a branch > `main` / root push เข้า `main` แล้วขึ้นเว็บเองในไม่กี่นาที
- โน้ตเก็บใน IndexedDB ของมือถือแต่ละเครื่อง db `idea-notes` store `kv` key `idea-notes.v1` (หม่ำ) และ `idea-notes-meyy.v1` (เหมย) ห้ามเปลี่ยน key ไม่งั้นโน้ตเดิมหาย

## การปล่อยเวอร์ชัน (ตอนนี้ v8)
- เพิ่มเลขพร้อมกัน 4 ที่: `APP_VERSION` ใน `index.html` และ `meyy/index.html`, `version.json` (`version` และ `notes` ภาษาไทยสั้นๆ), `const C = 'idea-notes-vX'` ใน `sw.js`
- แอปจะขึ้น "มีเวอร์ชันใหม่" ให้กดอัปเดต แล้วขึ้น "อัปเดตแล้ว" พร้อมบอกว่ามีอะไรใหม่
- ฟีเจอร์ใหญ่: ทำหน้าตัวอย่างให้หม่ำกดลองก่อน (ข้อมูลสมมติ) และห้ามปล่อยเวอร์ชันจนกว่าหม่ำจะโอเค ทำงานบน branch แยก แล้วค่อย merge เข้า `main`

## กฎที่ต้องรักษา
- ห้ามซูม (viewport user-scalable=no, ช่องพิมพ์ฟอนต์อย่างน้อย 16px) ไม่เด้งหรือเลื่อนที่ขอบ (overscroll-behavior: none ไม่กว้างเกินจอ)
- กดค้างแล้วไม่เลือกตัวหนังสือ (user-select: none, -webkit-touch-callout: none) ยกเว้นช่องพิมพ์
- ใช้ฟรีเท่านั้น ไม่มีล็อกอิน ไม่ใช้ API ที่ต้องจ่ายเงินในแอป
- repo เป็น public มีแค่โค้ด ห้าม commit ไฟล์สำรอง ไฟล์ส่งออก โน้ต รูปของหม่ำ หรือรหัสใดๆ
- ชื่อไฟล์ใน .zip ใช้ตัวอักษรอังกฤษ (ชื่อไทยใน zip เพี้ยน)
- เตือนหม่ำเสมอ: ถ้าลบไอคอนแอปจากหน้าจอโฮม โน้ตหาย ต้องสำรองก่อน

## ส่งเข้า Lark Base พร้อมรูป
- โหมด "ตาราง Lark Base" ได้ `lark-DATE.zip`: `lark-DATE.csv` (UTF-8 BOM, คอลัมน์ แถว, วันที่, รายการ, ประเภท (เงิน/งาน/อื่นๆ), ยอดเงิน, ผู้รับผิดชอบ, กำหนดส่ง, หมายเหตุ, รูป), `rows.json`, `images/row##-n.jpg`, `how-to-lark.txt`, `README-for-claude-code.md`
- เมื่อหม่ำส่ง .zip นี้มา ให้ทำตาม `README-for-claude-code.md` ในไฟล์: สร้าง 1 record ต่อแถว และอัปโหลดรูปเข้าคอลัมน์ไฟล์แนบ "ไฟล์รูป" ของแถวที่ตรงกัน ทดสอบแถวแรกก่อน
- Lark Open API (โดเมน open.larksuite.com): tenant token `POST /open-apis/auth/v3/tenant_access_token/internal`, อัปโหลดรูป `POST /open-apis/drive/v1/medias/upload_all` (parent_type=bitable_image, parent_node=app_token), สร้าง record `POST /open-apis/bitable/v1/apps/{app_token}/tables/{table_id}/records`
- ตั้งค่าครั้งเดียวฝั่งหม่ำ:
  1. open.larksuite.com > สร้าง Custom App ได้ App ID และ App Secret
  2. เปิดสิทธิ์ Base (bitable) และ Drive แล้ว Publish แอป
  3. ในตาราง Lark Base > ⋯ > เพิ่มแอปนี้เป็นผู้แก้ไขได้
  4. ตั้งค่าในเครื่องหรือ environment ที่ใช้ Claude Code เป็น `LARK_APP_ID` และ `LARK_APP_SECRET` ถ้าใช้ Claude Code บนคลาวด์ ต้องอนุญาตโดเมน `open.larksuite.com` ในการตั้งค่าเครือข่ายด้วย
- รหัสอ่านจาก environment variable เท่านั้น ห้ามพิมพ์ลงไฟล์ แชต หรือ commit
- ขอลิงก์ตารางจากหม่ำ: `/base/<app_token>?table=<table_id>`

## ประวัติสั้นๆ
- เริ่มเป็นหน้า artifact ใน claude.ai (เลิกใช้แล้ว) ย้ายมา GitHub Pages เพราะไม่อยากให้มีแถบ claude.ai ด้านบน
- v3 แถบเวอร์ชันใหม่ · v4 แก้แอปไม่อัปเดต · v6 แท็บบันทึกแล้ว · v7 เหมยเลือก #แท็ก ที่จะส่ง · v8 Lark พร้อมรูป
