# ITDS241 · เริ่มทบทวนทฤษฎี

> ⭐ **เริ่มได้ทันที:** [อ่านภาพรวมเว็บและ HTML](#web-01) · [ทวน JavaScript](#web-05) · [ฝึกทฤษฎี 20/70 ข้อ](#exam:web-theory)

เตรียมทบทวนสำหรับข้อสอบทฤษฎี 70 ข้อ โดยยังไม่ทราบว่าข้อสอบจริงออกบทไหน ชุดนี้เรียบเรียงจากสไลด์ที่ได้รับ 12 ไฟล์ 833 หน้า ครอบคลุมบท 1–6 และ 9–14 รวม 45 หัวข้อ มีคำถามตอบเอง 135 ข้อพร้อมเฉลย และคำถามเลือกตอบที่ดัดแปลงจากคู่คำถามเดียวกัน

> ⚠️ **บท 7–8 ไม่อยู่ในชุดไฟล์** จึงยังสรุปไม่ได้ และการมีบทใดในเว็บไม่ได้ยืนยันว่าบทนั้นจะออกสอบ ลำดับอ่านด้านล่างเป็นคำแนะนำแบ่งเวลา ไม่ใช่น้ำหนักข้อสอบ

## เลือกแผนตามเวลาที่เหลือ

| เวลาที่มี | วิธีใช้เวลา |
|---|---|
| 1 ชั่วโมง | 10 นาที ภาพรวม HTML/ฟอร์ม/CSS → 15 นาที JS, scope, DOM → 20 นาที Node, HTTP/REST, CORS/JWT และ React → 15 นาทีลองตอบ 20 ข้อแล้วทวนจุดที่ผิด |
| 3 ชั่วโมง | 30 นาที L1–4 → 35 นาที L5–6 → 40 นาที L9–11 → 35 นาที L12–14 → 30 นาทีฝึก 20 ข้อพร้อมดูเฉลย |
| 6 ชั่วโมง | 60 นาที L1–4 → 70 นาที L5–6 → 70 นาที L9–11 → 70 นาที L12–14 → 90 นาทีฝึก 70 ข้อ แล้วใช้ผลแยกบทเลือกเรื่องที่ต้องกลับไปอ่าน |

แผน 1 ชั่วโมงเป็นการตรวจความเข้าใจอย่างเร็ว ควรเลือกอ่านหัวข้อที่ยังอธิบายไม่ได้ก่อน ถ้ามีเวลาเพิ่มให้ทวนคำถามที่ผิดและหัวข้อที่ยังไม่ได้อ่าน

## ทางเดินของเนื้อหา

Browser ส่ง HTTP request → Server ประมวลผลและเข้าถึงข้อมูล → ส่ง response → Browser ใช้ HTML เป็นโครงสร้าง, CSS จัดรูปแบบ และ JavaScript/DOM จัดพฤติกรรม ส่วน React จัด UI เป็น components ที่เปลี่ยนตาม props/state

- **L1–2:** รู้ว่า request ไปไหน เอกสารและฟอร์มส่งอะไร
- **L3–4:** อ่าน selector, cascade และ layout ตาม viewport ให้เป็น
- **L5–6:** ไล่ค่าและ flow, แยก scope/callback และรู้ว่า event เปลี่ยน DOM อย่างไร
- **L9–11:** ตาม request ผ่าน Node/Express, แยก query/body และ cookie/session
- **L12–13:** อ่าน HTTP/JSON/REST และ flow ข้าม origin/ยืนยันตัวตน
- **L14:** แยก props/state, callback, lifecycle และ controlled forms

## เปิดบทอ่านและทวน

แต่ละบทใช้แท็บสรุปละเอียด สรุปก่อนสอบ และแบบฝึกของเว็บเดิม รายการหัวข้อด้านล่างช่วยตรวจว่าอ่านครบหรือยัง

### L1 · โลกเว็บและ HTML พื้นฐาน

[อ่านบท](#web-01) · [สรุปก่อนสอบ](#web-01-quick) · [แบบฝึก](#web-01-quiz)

- **อ่านก่อน:** Internet, WWW และทางเดินของ HTTP · PDF หน้า 5–19
- **อ่านก่อน:** โครงสร้าง HTML และการซ้อนแท็ก · PDF หน้า 20–41
- **อ่านต่อ:** ลิงก์ รูป รายการ และตาราง · PDF หน้า 42–66

อ้างอิง: Web_Lec1.pdf

### L2 · สื่อ ฟอร์ม และ Semantic HTML

[อ่านบท](#web-02) · [สรุปก่อนสอบ](#web-02-quick) · [แบบฝึก](#web-02-quiz)

- **เก็บรายละเอียดเมื่อมีเวลา:** Audio, Video และ YouTube · PDF หน้า 10–13
- **อ่านก่อน:** องค์ประกอบและการตรวจค่าฟอร์ม · PDF หน้า 14–39
- **อ่านก่อน:** การส่งฟอร์มและ GET/POST · PDF หน้า 40–44
- **อ่านต่อ:** Semantic elements และ layout · PDF หน้า 45–62

อ้างอิง: Web_Lec2.pdf

### L3 · CSS Selectors และ Cascade

[อ่านบท](#web-03) · [สรุปก่อนสอบ](#web-03-quick) · [แบบฝึก](#web-03-quiz)

- **อ่านก่อน:** Selector และ specificity · PDF หน้า 5–23
- **อ่านก่อน:** External, Internal, Inline และลำดับ Cascade · PDF หน้า 24–38
- **อ่านต่อ:** Box model, หน่วย และ float/clear · PDF หน้า 39–55

อ้างอิง: Web_Lec3.pdf

### L4 · Layout, Responsive Design และ Bootstrap

[อ่านบท](#web-04) · [สรุปก่อนสอบ](#web-04-quick) · [แบบฝึก](#web-04-quiz)

- **อ่านต่อ:** Float layout และ Flexbox · PDF หน้า 13–32
- **อ่านก่อน:** Responsive Web Design และ media query · PDF หน้า 33–45
- **อ่านต่อ:** Bootstrap grid และ breakpoint · PDF หน้า 46–63

อ้างอิง: Web_Lec4.pdf

### L5 · JavaScript พื้นฐานและ Control Flow

[อ่านบท](#web-05) · [สรุปก่อนสอบ](#web-05-quick) · [แบบฝึก](#web-05-quiz)

- **อ่านก่อน:** Script, ตัวแปรและชนิดข้อมูล · PDF หน้า 16–48
- **อ่านก่อน:** Operators และลำดับคำนวณ · PDF หน้า 49–56
- **อ่านก่อน:** Branch, Loop และการไล่ Flow · PDF หน้า 3–15, 57–77

อ้างอิง: Web_Lec5.pdf

### L6 · Functions, OOP, DOM และ Events

[อ่านบท](#web-06) · [สรุปก่อนสอบ](#web-06-quick) · [แบบฝึก](#web-06-quiz)

- **อ่านก่อน:** Function, first-class และ callback · PDF หน้า 3–22
- **อ่านก่อน:** Scope, lifetime และ closure · PDF หน้า 23–30
- **อ่านต่อ:** Constructor, class และ inheritance · PDF หน้า 10–13, 31–42
- **อ่านก่อน:** DOM tree, การเลือก element และ events · PDF หน้า 43–69

อ้างอิง: Web_Lec6.pdf

### L9 · Node.js Part I

[อ่านบท](#web-09) · [สรุปก่อนสอบ](#web-09-quick) · [แบบฝึก](#web-09-quiz)

- **อ่านก่อน:** Client/Server และ Node.js event loop · PDF หน้า 5–19
- **อ่านต่อ:** Global objects, modules, Path และ URL · PDF หน้า 20–31
- **อ่านก่อน:** File System, HTTP server และ route พื้นฐาน · PDF หน้า 32–55

อ้างอิง: 69-1-ITDS241-Lecture09-NodeJS-Part-I_261109_150624.pdf

### L10 · Node.js Part II · Express และ Form Handling

[อ่านบท](#web-10) · [สรุปก่อนสอบ](#web-10-quick) · [แบบฝึก](#web-10-quiz)

- **อ่านก่อน:** Express, npm, route และ Router · PDF หน้า 14–31, 35–38
- **อ่านต่อ:** Static files กับหน้า HTML · PDF หน้า 32–34
- **อ่านก่อน:** Express รับ GET query กับ POST body · PDF หน้า 39–52

อ้างอิง: 69-1-ITDS241-Lecture10-Nodejs-Part-II_261109_170725.pdf

### L11 · Node.js Part III · Cookies, Session และ Database

[อ่านบท](#web-11) · [สรุปก่อนสอบ](#web-11-quick) · [แบบฝึก](#web-11-quiz)

- **อ่านต่อ:** npm scripts และ .env · PDF หน้า 8–14
- **อ่านก่อน:** HTTP stateless และ cookies · PDF หน้า 15–29
- **อ่านก่อน:** Session ฝั่งเซิร์ฟเวอร์ · PDF หน้า 30–34
- **อ่านต่อ:** MySQL connection และผลของ SQL · PDF หน้า 35–50

อ้างอิง: 69-1-ITDS241-Lecture11-Nodejs-Part-III_261104_210624.pdf

### L12 · Web Services · HTTP, JSON และ REST

[อ่านบท](#web-12) · [สรุปก่อนสอบ](#web-12-quick) · [แบบฝึก](#web-12-quiz)

- **อ่านต่อ:** Architecture layers และ tiers · PDF หน้า 4–11
- **อ่านก่อน:** HTTP message, headers และ status codes · PDF หน้า 12–31
- **อ่านต่อ:** XML และที่เก็บข้อมูลในเบราว์เซอร์ · PDF หน้า 32–44
- **อ่านก่อน:** JSON object, array และการแปลง · PDF หน้า 45–54
- **อ่านก่อน:** Web Service, REST constraints และ resource methods · PDF หน้า 55–76
- **อ่านก่อน:** XMLHttpRequest และ Fetch · PDF หน้า 77–89

อ้างอิง: ITDS241-Lecture12-Web Services_261117_230237.pdf

### L13 · Web Services with Node.js · CRUD, CORS และ JWT

[อ่านบท](#web-13) · [สรุปก่อนสอบ](#web-13-quick) · [แบบฝึก](#web-13-quiz)

- **อ่านก่อน:** Student API และการทดสอบ CRUD · PDF หน้า 3–37
- **อ่านก่อน:** Same-origin policy และ CORS · PDF หน้า 38–45
- **อ่านก่อน:** Token authentication และ JWT · PDF หน้า 46–66
- **อ่านต่อ:** Axios และการไล่ตรวจ Node.js · PDF หน้า 67–82

อ้างอิง: ITDS241-Lecture13-Web Services with Nodejs_261119_093003.pdf

### L14 · Introduction to React 1

[อ่านบท](#web-14) · [สรุปก่อนสอบ](#web-14-quick) · [แบบฝึก](#web-14-quiz)

- **อ่านก่อน:** Components, props และ lifting state up · PDF หน้า 3–30
- **อ่านก่อน:** Virtual DOM, one-way binding และ rendering · PDF หน้า 34–48
- **อ่านก่อน:** JSX, function/class component และ props · PDF หน้า 49–64
- **อ่านก่อน:** State, lifecycle และ event handling · PDF หน้า 65–83
- **อ่านก่อน:** Lists, keys และ controlled forms · PDF หน้า 84–98

อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf

## วิธีฝึก 20 หรือ 70 ข้อ

[เปิดชุดทฤษฎีจากสไลด์ 12 บท](#exam:web-theory) แล้วเลือก 20 หรือ 70 ข้อ เวลาฝึก 30/90 นาทีเป็นค่าจัดเวลาอ่าน ไม่ใช่การยืนยันเวลาข้อสอบจริง

ชุดฝึกนี้เลือกเฉพาะคำถามจากชุดสไลด์ที่ได้รับ ตัวเลือกดัดแปลงจากคำตอบในหัวข้อเดียวกันเพื่อฝึกแยกหน้าที่และความหมาย ไม่ใช่ข้อสอบจริงหรือการจำลองสัดส่วนบทที่จะออกสอบ

ก่อนเริ่มตอบ ปิดปุ่ม “เฉลยทันทีเมื่อกดตอบ” หากต้องการตอบครบแล้วส่งเพื่อดูคะแนนครั้งเดียว หลังส่งจะเห็นผลแยกบทและทางกลับไปอ่านสรุป ข้อผิดอยู่ในสมุดข้อที่ผิด และกดทำชุดใหม่ได้

## สรุปสั้นก่อนเข้าห้องสอบ

- แยกโครงสร้าง/รูปแบบ/พฤติกรรม: HTML / CSS / JavaScript
- แยกจุดอ่านข้อมูล: URL query / request body / path parameter
- แยกข้อมูลสถานะ: cookie ที่ browser / session data ที่ server
- แยกการเข้าถึงข้าม origin ออกจากการยืนยันตัวตน: CORS / token
- แยกข้อมูลที่ parent ส่งให้กับข้อมูลเปลี่ยนได้ของ component: props / state
- ตอบคำถาม “คืออะไร / ต่างกันอย่างไร / flow ต่อไปเกิดอะไร” แล้วค่อยเปิดเฉลยตรวจตนเอง
