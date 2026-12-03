# ITDS241 · ภาพรวมและแผนทบทวนทฤษฎี

> ⭐ **เริ่มได้ทันที:** [อ่านภาพรวมเว็บและ HTML (L1)](#web-01) · [ทวน JavaScript (L5)](#web-05) · [ทวน Node.js (L9)](#web-09) · [ฝึกทำข้อสอบทฤษฎี (#exam:web-theory)](#exam:web-theory)

หน้านี้เป็นแผนที่รวมทุกบทของวิชา **ITDS241 Web Technologies and Applications** ครอบคลุมสไลด์ที่มีทั้งหมด **12 บท (L1–L6 และ L9–L14)** เพื่อใช้ทบทวนตั้งแต่พื้นฐานหน้าเว็บไปจนถึง Back-end, Web Services และ React

> 📝 **หมายเหตุ:** บทที่ **7–8** ไม่อยู่ในชุดไฟล์สไลด์ที่ได้รับ จึงมีเฉพาะ L1–L6 และ L9–L14 ในคลังสรุปนี้

---

## 🔗 ภาพใหญ่ของทั้งวิชา (Big Picture)

ถ้ามองการพัฒนาเว็บเป็นภาพเดียว ทั้ง 12 บทเชื่อมกันเป็นวงจร Request–Response แบบนี้:

1. **ฝั่งผู้ใช้ (Front-end พื้นฐาน — L1–L4):** Browser ส่ง HTTP request ไปขอหน้าเว็บ → ได้ **HTML** (โครงสร้าง + ฟอร์ม) และ **CSS** (ตกแต่ง + Responsive Layout / Flexbox / Bootstrap) มาแสดงผล
2. **ฝั่งโต้ตอบ (JavaScript & DOM — L5–L6):** JavaScript จัดการ logic, scope/closure, OOP และเข้าไปแก้ **DOM + Events** บนหน้าเว็บให้โต้ตอบกับผู้ใช้ได้
3. **ฝั่งเซิร์ฟเวอร์ (Node.js & Express — L9–L11):** **Node.js** รัน JS นอก browser ด้วย Single-thread Event Loop → ใช้ **Express** จัดการ routing, อ่าน query/body, เก็บสถานะด้วย **Cookies / Session**, และต่อฐานข้อมูล **MySQL**
4. **เชื่อมต่อและยืนยันตัวตน (Web Services — L12–L13):** สื่อสารผ่าน **HTTP + JSON / REST API**, จัดการ **CORS** เมื่อเรียกข้าม origin, ยืนยันตัวตนด้วย **JWT**, และเรียก API จากโค้ดด้วย Fetch / Axios
5. **UI สมัยใหม่ (React — L14):** แยกหน้าเว็บเป็น **Components**, ส่งข้อมูลทางเดียวผ่าน **Props**, จัดการข้อมูลเปลี่ยนได้ด้วย **State** (`this.state` / `this.setState`), Lifecycle, Events, Lists และ Controlled Forms

---

## 🗺️ สารบัญบทเรียนทั้งหมด (L1–L6, L9–L14)

### กลุ่มที่ 1: HTML & CSS (โครงสร้างและการจัดหน้า)

- **L1 · โลกเว็บและ HTML พื้นฐาน** — Internet vs WWW, เส้นทาง HTTP, โครงสร้างแท็ก HTML, ลิงก์, รูปภาพ, รายการ และตาราง
  - [อ่านบทเต็ม](#web-01) · [สรุปก่อนสอบ](#web-01-quick) · [แบบฝึกบทนี้](#web-01-quiz)
- **L2 · สื่อ ฟอร์ม และ Semantic HTML** — Audio/Video, องค์ประกอบฟอร์มและการตรวจค่า, การส่งฟอร์ม `GET` vs `POST` และ Semantic elements
  - [อ่านบทเต็ม](#web-02) · [สรุปก่อนสอบ](#web-02-quick) · [แบบฝึกบทนี้](#web-02-quiz)
- **L3 · CSS Selectors และ Cascade** — Selectors, Specificity, External/Internal/Inline CSS, ลำดับ Cascade, Box Model และ `float`/`clear`
  - [อ่านบทเต็ม](#web-03) · [สรุปก่อนสอบ](#web-03-quick) · [แบบฝึกบทนี้](#web-03-quiz)
- **L4 · Layout, Responsive Design และ Bootstrap** — Float layout, Flexbox, Responsive Web Design, Media Query และ Bootstrap Grid / Breakpoints
  - [อ่านบทเต็ม](#web-04) · [สรุปก่อนสอบ](#web-04-quick) · [แบบฝึกบทนี้](#web-04-quiz)

### กลุ่มที่ 2: JavaScript & DOM (ตรรกะและการโต้ตอบ)

- **L5 · JavaScript พื้นฐานและ Control Flow** — การแทรก Script, ตัวแปรและชนิดข้อมูล, Operators, Branch (`if`/`switch`) และ Loop
  - [อ่านบทเต็ม](#web-05) · [สรุปก่อนสอบ](#web-05-quick) · [แบบฝึกบทนี้](#web-05-quiz)
- **L6 · Functions, OOP, DOM และ Events** — First-class function & Callback, Scope & Closure, Constructor/Class/Inheritance, DOM Tree และ Event Handling
  - [อ่านบทเต็ม](#web-06) · [สรุปก่อนสอบ](#web-06-quick) · [แบบฝึกบทนี้](#web-06-quiz)

### กลุ่มที่ 3: Node.js, Express & Database (Back-end)

- **L9 · Node.js Part I: Intro, Modules, First Server** — Client vs Server, Single-thread Event Loop, Global Objects, `module.exports`/`require`, Path, URL, File System และ `http` server
  - [อ่านบทเต็ม](#web-09) · [สรุปก่อนสอบ](#web-09-quick) · [แบบฝึกบทนี้](#web-09-quiz)
- **L10 · Node.js Part II: Express และ Form Handling** — npm, Express Routing & `Router`, Static files, การรับ `GET` query และ `POST` body
  - [อ่านบทเต็ม](#web-10) · [สรุปก่อนสอบ](#web-10-quick) · [แบบฝึกบทนี้](#web-10-quiz)
- **L11 · Node.js Part III: Cookies, Session และ Database** — npm scripts & `.env`, HTTP Statelessness, Cookies ฝั่ง client, Session ฝั่ง server และการต่อ MySQL
  - [อ่านบทเต็ม](#web-11) · [สรุปก่อนสอบ](#web-11-quick) · [แบบฝึกบทนี้](#web-11-quiz)

### กลุ่มที่ 4: Web Services & React

- **L12 · Web Services: HTTP, JSON และ REST** — Architecture Layers/Tiers, HTTP Message & Status Codes, XML & Web Storage, JSON, หลักการ REST, `XMLHttpRequest` และ `Fetch`
  - [อ่านบทเต็ม](#web-12) · [สรุปก่อนสอบ](#web-12-quick) · [แบบฝึกบทนี้](#web-12-quiz)
- **L13 · Web Services with Node.js: CRUD, CORS และ JWT** — การสร้าง CRUD API, Same-Origin Policy & CORS, Token Authentication & JWT และการใช้ Axios
  - [อ่านบทเต็ม](#web-13) · [สรุปก่อนสอบ](#web-13-quick) · [แบบฝึกบทนี้](#web-13-quiz)
- **L14 · Introduction to React 1** — Components & Props, Lifting State Up, Virtual DOM & Reconciliation, One-way Binding, CSR vs SSR, JSX, Class State (`this.state` / `this.setState`), Lifecycle, Events, Lists & Keys และ Controlled Forms
  - [อ่านบทเต็ม](#web-14) · [สรุปก่อนสอบ](#web-14-quick) · [แบบฝึกบทนี้](#web-14-quiz)

---

## 🧪 แนวทางการทบทวนและฝึกทำข้อสอบ

1. **ถ้ารีบ / เวลาน้อย:** อ่านหน้า `สรุปก่อนสอบ` (`#-quick`) ของแต่ละกลุ่มให้ครบ แล้วกดเข้าไปทำ [ชุดฝึกทฤษฎี (#exam:web-theory)](#exam:web-theory) แบบ 20 ข้อ เพื่อเช็กจุดที่ยังสับสน
2. **ถ้ามีเวลาทบทวนเต็มที่:** อ่านบทเต็มทีละกลุ่ม (L1–4 → L5–6 → L9–11 → L12–14) ทำแบบฝึกท้ายบท (`#-quiz`) ของบทที่ยังไม่แม่น แล้วค่อยทดสอบชุดใหญ่ 70 ข้อใน [ชุดฝึกทฤษฎี (#exam:web-theory)](#exam:web-theory)
3. **เคล็ดลับตอนทำชุดฝึก:** ลองปิดตัวเลือก “เฉลยทันทีเมื่อกดตอบ” เพื่อให้ได้ลองคิดรวดเดียวเหมือนสอบจริง จากนั้นค่อยดูผลแยกตามบทเพื่อกลับไปเก็บเฉพาะเรื่องที่พลาด

---

## ⭐ จุดแยกแยะสำคัญที่ต้องแม่นก่อนเข้าห้องสอบ

- **โครงสร้าง / รูปแบบ / พฤติกรรม:** HTML (โครงสร้าง) · CSS (หน้าตา) · JavaScript (พฤติกรรม)
- **การส่งข้อมูลเข้า Server:** URL Query (`req.query`, `?a=1`) · Route/Path Parameter (`req.params`, `/:id`) · Request Body (`req.body`, POST/PUT)
- **การจำสถานะบน HTTP ที่เป็น Stateless:** **Cookie** เก็บที่ Browser · **Session** เก็บข้อมูลจริงที่ Server (Browser ถือแค่ Session ID)
- **ความปลอดภัยของ API:** **CORS** คุมสิทธิ์การเรียกข้าม Origin ของ Browser · **JWT** ยืนยันตัวตนว่าผู้ใช้เป็นใครและมีสิทธิ์อะไร
- **ข้อมูลใน React:** **Props** ส่งจาก Parent ลง Child (Read-Only) · **State** เก็บภายใน Component และแก้ด้วย `this.setState()`
