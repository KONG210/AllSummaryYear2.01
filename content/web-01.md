# L1 · Intro to Internet, WWW & HTML (Part I)

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#web-01-quiz) · [สรุปก่อนสอบ](#web-01-quick) · [ทบทวนทฤษฎี ITDS241](#web-review)

## ภาพรวมของบท

บทนี้เป็นการปูพื้นฐานทั้งหมดก่อนเข้าสู่การเขียนเว็บจริง เริ่มตั้งแต่ทำความเข้าใจว่า **Internet** กับ **World Wide Web (WWW)** ทำงานเบื้องหลังอย่างไร (Client–Server, TCP/IP, IP Address, Port, DNS, URL) แล้วค่อยลงมือเขียน **HTML / HTML5** ด้วย Tag พื้นฐานตั้งแต่โครงสร้างเอกสารไปจนถึงตาราง

**เป้าหมายของบท (Course Objective)**
- อธิบายประวัติ องค์ประกอบสำคัญ และหลักการทำงานของ Internet และ WWW ได้
- ระบุองค์ประกอบสำคัญของไฟล์เอกสาร HTML ได้ถูกต้อง
- ใช้ HTML tags พื้นฐานสร้างหน้าเว็บเบื้องต้นได้ (Headings, Paragraph, Line break, Links, Lists, Images, Character Entities, Comments, Tables)

**ลำดับเนื้อหา:** Internet คืออะไร → TCP/IP, IP, Port & DNS → WWW & URL → ภาพรวม Front-end / Back-end → โครงสร้างเอกสาร HTML & กฎของ Tag → Tag พื้นฐาน → Hyperlinks & Lists → Images, Character Entities & Comments → HTML Tables

> 🔗 ภาพใหญ่: เวลาเราพิมพ์ URL ใน browser เพื่อเปิดหน้าเว็บ 1 หน้า เบื้องหลังคือ Client ส่ง HTTP Request ผ่านระบบเครือข่าย TCP/IP (ใช้ DNS แปลงชื่อโดเมนเป็น IP + ระบุ Port) ไปยัง Web Server แล้ว Server ส่งไฟล์ `.html` กลับมาให้ Browser แปลผล (parse) คำสั่ง Tag ต่าง ๆ ออกมาเป็นหน้าตาเว็บไซต์ที่เราเห็น

---

## 1. Introduction to the Internet

### 🔹 Internet คืออะไร และเกิดขึ้นได้อย่างไร?

**คืออะไร?**
- **Internet** เป็นระบบเครือข่ายคอมพิวเตอร์ที่ใหญ่ที่สุดในโลก เชื่อมโยงเครือข่ายย่อยจำนวนมากเข้าด้วยกัน
- ใช้มาตรฐานและกฎเกณฑ์ในการสื่อสารเดียวกันคือ **TCP/IP**
- มีจุดเริ่มต้นจากงานวิจัยด้านการทหารและวิชาการของสหรัฐฯ ในช่วงปี 1970s–1980s

**ไทม์ไลน์สำคัญของ Internet**
| ปี | เหตุการณ์สำคัญ |
|---|---|
| **1966** | เริ่มโครงการ **ARPA** (Advanced Research Projects Agency) |
| **1969** | ติดตั้ง **ARPANET** node แรกที่ UCLA Network Measurement Center |
| **1973** | ARPANET เชื่อมต่อระหว่างประเทศไปยังมหาวิทยาลัยอื่น ๆ |
| **1974** | เผยแพร่รายละเอียดการออกแบบ **TCP** (Transmission Control Protocol) |
| **1983** | ออกแบบระบบ **DNS** (Domain Name Server) |
| **1990** | ยุติ ARPANET และถือกำเนิด **World Wide Web (WWW)** |

### 🔹 องค์ประกอบของระบบ Internet (Internet Components)

| องค์ประกอบ | หน้าที่ |
|---|---|
| **Client** | ฝั่งผู้ใช้หรือคอมพิวเตอร์ที่ส่งคำขอ (**Request**) บริการ |
| **Server** | ฝั่งผู้ให้บริการหรือคอมพิวเตอร์ที่ตอบกลับ (**Response**) ข้อมูลหรือการทำงาน เช่น Web Server, Mail Server |
| **Network** | ระบบเครือข่ายที่เชื่อมโยงคอมพิวเตอร์หลายเครื่องให้สื่อสารกันได้ |
| **Router / Gateway** | อุปกรณ์เชื่อมโยงเครือข่าย 2 เครือข่ายเข้าด้วยกันและหาเส้นทางส่งข้อมูล |
| **Firewall** | อุปกรณ์ดูแลความปลอดภัย ตรวจสอบข้อมูลที่เดินทางเข้า-ออกระบบเครือข่าย |

### 🔹 TCP/IP Protocols: แบ่ง packet และส่งให้ถึงปลายทาง

> 📌 **Definition:** **TCP/IP** คือชุดโปรโตคอลมาตรฐานและกฎเกณฑ์หลักในการสื่อสารของระบบ Internet

- **TCP (Transmission Control Protocol)** — ทำหน้าที่ **แบ่งข้อมูลออกเป็นส่วนย่อย ๆ เรียกว่า packet** ที่ฝั่งส่ง และ **ประกอบ packet เหล่านั้นกลับคืนให้เหมือนเดิม** ที่ฝั่งรับ
- **IP (Internet Protocol)** — ทำหน้าที่ **ส่ง packet และทำการ routing** ให้เดินทางผ่านเครือข่ายไปถึงจุดหมายปลายทางได้ถูกต้อง

### 🔹 IP Addressing, Ports และ Domain Name (DNS)

- **IP Address**: ชุดตัวเลขระบุที่อยู่ของอุปกรณ์ในเครือข่าย มีทั้ง **IPv4** และ **IPv6**
  - รูปแบบ **IPv4** (ใช้หลัก ๆ) คือ `###.###.###.###` โดยตัวเลขแต่ละชุดมีค่าได้ตั้งแต่ **0 ถึง 255** ($2^8$) เช่น `64.236.16.116` (CNN), `74.125.71.102` (Google)
- **Services and Ports**: บนเครื่อง Server 1 เครื่องอาจรันหลายบริการพร้อมกัน จึงต้องมี **Port** ระบุบริการที่ต้องการ
  - **Port มาตรฐานที่พบบ่อย:**
    - `HTTP` → Port **80**
    - `FTP` → Port **21**
    - `Telnet` → Port **23**
    - `SMTP` → Port **25**

> ⭐ จำง่าย ๆ: **IP Address = ที่อยู่ตึก** (พาเราไปถึงเครื่อง), **Port = หมายเลขห้อง** (พาเราไปถึงบริการที่ต้องการบนเครื่องนั้น)

- **Domain Name & DNS**:
  - **Domain Name** คือชื่อโดเมนที่จำง่ายกว่าตัวเลข IP โดยมีโครงสร้างแบบลำดับชั้น (**Hierarchy**) จากขวาไปซ้าย เช่น `www.mahidol.ac.th` (root `.` → `.th` → `.ac` → `.mahidol` → `www`)
  - ตัวอย่าง Top-level domain: `.com` (commercial), `.edu` (education), `.gov` (government), `.org` (organization), `.th` (Thailand)
  - **DNS (Domain Name Server)** ทำหน้าที่เหมือนสมุดโทรศัพท์ **จับคู่ระหว่าง Domain Name กับ IP Address** เช่น `www.google.com` ↔ `66.249.89.104`

---

## 2. World Wide Web (WWW) & ภาพรวม Web Programming

### 🔹 WWW คืออะไร และทำงานอย่างไร?

> 📌 **Definition:** **WWW (World Wide Web หรือ the Web)** เปิดตัวในปี **1992** โดย **Tim Berners-Lee** เป็นบริการข้อมูลรูปแบบหนึ่งบน Internet ที่เชื่อมโยงข้อความ รูปภาพ และสื่อต่าง ๆ เข้าด้วยกันด้วย **Hyperlinks** และสื่อสารกันผ่าน **HTTP protocol**

**4 องค์ประกอบการทำงานของ WWW**
1. **Web Server** — ฝั่งผู้ให้บริการที่เก็บและส่งมอบหน้าเว็บ
2. **Web Pages** — เอกสารหน้าเว็บที่ประกอบด้วยชุดคำสั่งพื้นฐาน เช่น HTML
3. **Web Client** — ฝั่งผู้ใช้บริการที่ขออ่านหรือส่ง request ข้อมูล
4. **Web Browser** — โปรแกรมฝั่ง Client (เช่น Chrome, Firefox, Edge) ที่ทำหน้าที่ส่ง HTTP Request และ **แปลผลคำสั่ง HTML/CSS** ออกมาแสดงบนหน้าจอ

> ⚠️ มักสับสน: **Internet ≠ WWW** — Internet คือ "โครงข่ายถนนและระบบขนส่ง" (เครือข่าย + TCP/IP) ส่วน WWW คือ "บริการเว็บไซต์" ที่วิ่งอยู่บนถนนสายนั้นอีกที (นอกจาก WWW แล้วยังมีบริการอื่นบน Internet เช่น Email/SMTP, FTP)

### 🔹 โครงสร้างของ URL (Uniform Resource Locator)

Browser ระบุ resource ที่ต้องการผ่าน **URL** ซึ่งอยู่ใน HTTP Request:

```text
http://john:secret@www.example.com:8080/demo/index.html
└─┬─┘  └────┬────┘ └──────┬───────┘ └─┬─┘ └──────┬───────┘
protocol  user:pass   domain name   port       path
```

- **Protocol:** `http` (หรือ `https`)
- **Username:Password** (optional): ข้อมูลยืนยันตัวตน (พบน้อยในเว็บทั่วไป)
- **Domain name:** ชื่อโดเมนของ server
- **Port:** หมายเลขพอร์ต (ถ้าไม่ใส่ HTTP จะใช้ `80` โดยอัตโนมัติ)
- **Path:** ตำแหน่งไฟล์หรือ resource บน server

### 🔹 ภาพรวมการพัฒนาเว็บ (Front-end, Back-end, Full-stack)

- **Front-end (Client-side):** ส่วนที่แสดงผลและโต้ตอบกับผู้ใช้บน Browser → **HTML** (โครงสร้าง), **CSS** (ความสวยงาม/Layout), **JavaScript** (การโต้ตอบ/ตรรกะ)
- **Back-end (Server-side):** ส่วนหลังบ้านที่จัดการข้อมูล ตรรกะ และฐานข้อมูล → **Node.js**, **Web Service (API)**, **Database**
- **Framework สมัยใหม่:** เช่น **React** (และในวิชานี้จะเรียนไล่ตั้งแต่ HTML → CSS → JS → Web Service → Node.js → React)

---

## 3. Introduction to HTML & โครงสร้างพื้นฐาน

### 🔹 HTML คืออะไร?

> 📌 **Definition:** **HTML (HyperText Markup Language)** คือภาษาหลักสำหรับสร้างโครงสร้างหน้าเว็บ ประกอบด้วย **markup tags** ที่คอยบอก Web Browser ว่าเนื้อหาส่วนไหนคืออะไรและควรแสดงผลอย่างไร โดย 1 ไฟล์เรียกว่า **HTML Document** บันทึกด้วยนามสกุล `.html` หรือ `.htm`

**ประวัติย่อ:** Tim Berners-Lee สร้าง HTML ในปี **1991** → HTML2 (1995) → HTML3 (1997) → HTML4 (1999) → XHTML (2000) → **HTML5 (2014)** → HTML5.2 (2017)

### 🔹 โครงสร้างหลักของเอกสาร HTML (Global Structure)

ทุกไฟล์ HTML ควรเริ่มต้นด้วยโครงสร้างมาตรฐานนี้เสมอ:

```html
<!DOCTYPE html>
<html lang="en">
    <head>
        <title>I Love HTML</title>
    </head>
    <body>
        Everything displayed on your page will be in here.
    </body>
</html>
```

| Tag | หน้าที่ |
|---|---|
| `<!DOCTYPE html>` | ประกาศชนิดเอกสารว่าเป็น HTML5 ต้องอยู่ **บรรทัดแรกสุด** ก่อน `<html>` |
| `<html> ... </html>` | ราก (container) ที่ครอบ HTML elements ทั้งหมดของหน้า (ยกเว้น `<!DOCTYPE>`) |
| `<head> ... </head>` | ส่วนหัวของเอกสาร เก็บข้อมูลเมตา เช่น `<title>`, `<style>`, `<script>`, `<meta>` (ไม่แสดงในเนื้อหาหน้าเว็บ) |
| `<title> ... </title>` | ชื่อเอกสารที่แสดงบนแถบแท็บ (toolbar/tab) ของ Browser |
| `<body> ... </body>` | เนื้อหาทั้งหมดที่จะแสดงผลบนหน้าเว็บ (ข้อความ, ลิงก์, รูป, ตาราง, รายการ ฯลฯ) |

### 🔹 กฎสำคัญของการเขียน HTML Tags

1. **รูปแบบของ Element:** `<tag-name>Content to be displayed</tag-name>` (Opening Tag + Content + Closing Tag)
2. **Case-insensitive:** Tag จะเขียนพิมพ์เล็กหรือพิมพ์ใหญ่ก็ได้ (เช่น `<P>` หรือ `<p>`) **แต่นิยมใช้ตัวพิมพ์เล็กทั้งหมด**
3. **Closing Tags:** บาง Tag เป็น Tag เดี่ยวไม่ต้องมี Tag ปิด (Void element) เช่น `<br>`, `<img>`
4. **Unknown tags are ignored:** หากพิมพ์ชื่อ Tag ผิดหรือใส่ Tag ที่ Browser ไม่รู้จัก Browser จะ **ไม่แจ้ง Error** แต่จะข้ามการแปล Tag นั้นไป (เพื่อให้รองรับ Tag ใหม่ ๆ ในอนาคตได้)
5. **Nesting Rules (การซ้อน Tag):** Tag สามารถ **ซ้อนกัน (nested)** ได้ แต่ **ห้ามไขว้ทับซ้อนกัน (overlap)**
   - ✅ ถูก: `<p><b>ข้อความ</b></p>`
   - ❌ ผิด: `<p><b>ข้อความ</p></b>`
6. **Attributes:** ข้อมูลเสริมของ Tag ใส่ใน Opening Tag รูปแบบ `name="value"` เช่น `<html lang="en">`
   - ใช้ได้ทั้ง `"double quotes"` (นิยมสุด) และ `'single quotes'` (จำเป็นเมื่อค่าข้างในมี double quote เช่น `value='John "ShotGun" Nelson'`)
7. **Comments:** ใช้ `<!-- ข้อความคอมเมนต์ -->` Browser จะข้ามไม่แสดงผล (สังเกต: มีเครื่องหมาย `!` เฉพาะตอนเปิด `<!--` ไม่มีในตอนปิด `-->`)
8. **HTML Validation & Style Guide:** ควรใช้ indentation (ย่อหน้า) เพื่อให้อ่านง่าย และตรวจสอบความถูกต้องของไวยากรณ์ได้ที่ `https://validator.w3.org/`

---

## 4. Basic Tags: Headings, Paragraph, Line Break

### 🔹 Headings (`<h1>` ถึง `<h6>`)

- ใช้สร้างหัวข้อ 6 ระดับ: `<h1>` ใหญ่และสำคัญที่สุด ไปจนถึง `<h6>` เล็กที่สุด
- Browser จะเพิ่มบรรทัดว่างทั้งก่อนและหลังหัวข้อให้อัตโนมัติ

```html
<h1>This is a heading h1</h1>
<h2>This is a heading h2</h2>
<h3>This is a heading h3</h3>
<h4>This is a heading h4</h4>
<h5>This is a heading h5</h5>
<h6>This is a heading h6</h6>
```

### 🔹 Paragraph (`<p>`) และ Line Break (`<br>`)

- `<p> ... </p>`: ใช้แบ่งย่อหน้า Browser จะขึ้นบรรทัดใหม่หลังจบย่อหน้าให้อัตโนมัติ
- **Whitespace collapsing:** ใน HTML หากพิมพ์เว้นวรรคหลายเคาะ หรือกด Enter ขึ้นบรรทัดใหม่ในโค้ดเฉย ๆ Browser จะยุบเว้นวรรคที่ติดกันเหลือเพียง **1 ช่องว่าง**
- `<br>`: ใช้บังคับขึ้นบรรทัดใหม่ ณ ตำแหน่งนั้นทันที (ไม่ต้องมี Tag ปิด)

```html
<p>This <br>is a para<br>graph with line breaks</p>
```

---

## 5. Hyperlinks & Lists

### 🔹 Hypertext Links (`<a>`)

ใช้ Tag `<a>` (Anchor) ร่วมกับ attribute `href` เพื่อกำหนดปลายทางของลิงก์:

```html
<!-- ลิงก์ข้อความ -->
<a href="https://mycourses.ict.mahidol.ac.th/">MyCourses</a>

<!-- ลิงก์ครอบหัวข้อ -->
<a href="https://mycourses.ict.mahidol.ac.th/"><h1>MyCourses</h1></a>

<!-- ลิงก์ส่งอีเมล (ใช้ mailto:) -->
<a href="mailto:abc@example.com">Send Email</a>
```

**Absolute Path vs Relative Path ใน `href`**
| ชนิดของ Path | ความหมาย | ตัวอย่าง |
|---|---|---|
| **Absolute Path** | URL แบบเต็ม ระบุโปรโตคอลและโดเมน เข้าถึงผ่าน Internet ได้จากทุกที่ | `<a href="https://www.google.com">Google</a>` |
| **Relative Path** | อ้างอิงตำแหน่งไฟล์เทียบกับไฟล์ HTML ปัจจุบัน (เช่น อยู่ในโฟลเดอร์เดียวกัน) | `<a href="1_headings.html">Link to Heading</a>` |

### 🔹 Lists (รายการ 3 แบบ)

1. **Ordered List (`<ol>` + `<li>`):** รายการแบบมีลำดับตัวเลข (1, 2, 3, ...)
2. **Unordered List (`<ul>` + `<li>`):** รายการแบบไม่มีลำดับ (ใช้ bullet point)
3. **Definition List (`<dl>` + `<dt>` + `<dd>`):** รายการคำศัพท์และคำอธิบาย (`<dt>` = Term, `<dd>` = Description)

```html
<!-- Ordered List -->
<ol>
    <li>Google</li>
    <li>Bing</li>
</ol>

<!-- Unordered List (ซ้อนกันเป็น Nested List ได้) -->
<ul>
    <li>States:
        <ul>
            <li>Vermont</li>
            <li>Maine</li>
        </ul>
    </li>
</ul>

<!-- Definition List -->
<dl>
    <dt>HTML</dt>
    <dd>Hypertext Markup Language</dd>
    <dt>CSS</dt>
    <dd>Cascading Style Sheets</dd>
</dl>
```

> ⭐ จำง่าย ๆ: HTML tags ส่วนใหญ่สามารถซ้อน (nest) กันได้ เช่น เอา `<a>` ไปใส่ใน `<dt>` หรือเอา `<ul>` ไปซ้อนใน `<li>` ของ `<ul>` อีกชั้น

---

## 6. Images & Character Entities

### 🔹 Images (`<img>`)

ใช้ Tag `<img>` (ไม่มี Tag ปิด) ร่วมกับ attribute:
- `src`: ระบุ URL หรือ path ของไฟล์รูปภาพ
- `alt`: ข้อความอธิบายรูปภาพ ช่วยเรื่อง **Accessibility** (ให้ Screen Reader อ่านให้ผู้พิการทางสายตาฟัง และแสดงข้อความแทนเมื่อรูปโหลดไม่ขึ้น)

**ไฟล์รูปภาพที่นิยมใช้บนเว็บ:** `GIF`, `JPEG`, `PNG`, `SVG`

```html
<!-- รูปภาพปกติ -->
<img src="Images/Usagi_Clap.gif" alt="A Rabbit is clapping">

<!-- รูปภาพที่คลิกเป็นลิงก์ได้ (Clickable Image) -->
<a href="http://www.kanahei.com/">
    <img src="Images/Usagi_Clap.gif" alt="Rabbit with Penguin">
</a>
```

### 🔹 Character Entities

**คืออะไร?** ชุดคำสั่งพิเศษสำหรับแสดงอักขระสงวนใน HTML (เช่น `<`, `>`, `&`) หรือสัญลักษณ์พิเศษต่าง ๆ เพื่อไม่ให้ Browser เข้าใจผิดว่าเป็น Tag

- รูปแบบ: `&entity_name;` หรือ `&#entity_number;`
- **Case-sensitive:** ชื่อ entity ต้องพิมพ์ตัวเล็ก-ใหญ่ให้ถูกต้อง เช่น ถ้าอยากพิมพ์ข้อความ `<html&gt;` หรือ `&lt;html&gt;` ออกมาให้เห็นเป็นตัวอักษร `<html>` บนหน้าเว็บ ต้องเขียนว่า `&lt;html&gt;` ไม่ใช่พิมพ์ `<html>` ตรง ๆ

| ผลลัพธ์ | ความหมาย | Entity Name | Entity Number |
|---|---|---|---|
| (เว้นวรรคไม่ตัดบรรทัด) | Non-breaking space | `&nbsp;` | `&#160;` |
| `<` | Less than | `&lt;` | `&#60;` |
| `>` | Greater than | `&gt;` | `&#62;` |
| `&` | Ampersand | `&amp;` | `&#38;` |
| `"` | Quotation mark | `&quot;` | `&#34;` |
| `'` | Apostrophe | `&apos;` | `&#39;` |
| `©` | Copyright | `&copy;` | `&#169;` |
| `®` | Trademark | `&reg;` | `&#174;` |
| `×` / `÷` | คูณ / หาร | `&times;` / `&divide;` | `&#215;` / `&#247;` |

> ⚠️ มักสับสน: HTML Tags เป็น **case-insensitive** (ตัวเล็ก/ใหญ่ก็ได้) แต่ Character Entities เป็น **case-sensitive** (ต้องตรงตัว)

---

## 7. HTML Tables (`<table>`)

### 🔹 โครงสร้างพื้นฐานของตาราง

- `<table> ... </table>`: ตัวตารางทั้งหมด (โดยค่าเริ่มต้น **ไม่มีเส้นขอบ** ต้องกำหนดด้วย CSS เช่น `border: 1px solid black;`)
- `<tr> ... </tr>`: แถว (Table Row)
- `<th> ... </th>`: หัวตาราง (Table Header) — ตัวอักษรจะ **ตัวหนาและจัดกึ่งกลาง** อัตโนมัติ
- `<td> ... </td>`: ช่องข้อมูล (Table Data) — ตัวอักษรปกติและชิดซ้าย (สามารถใส่ข้อความ รูปภาพ หรือ Tag อื่นข้างใน `<td>` ได้)
- เซลล์ว่าง: ใส่ `&nbsp;` ข้างใน เช่น `<td>&nbsp;</td>` เพื่อให้ Browser วาดกรอบเซลล์ได้สมบูรณ์

### 🔹 การผสานเซลล์ (`colspan` และ `rowspan`)

- `colspan="N"`: ขยายเซลล์ครอบคลุม **N คอลัมน์** ไปทางขวา
- `rowspan="N"`: ขยายเซลล์ครอบคลุม **N แถว** ลงด้านล่าง

```html
<table>
    <tr>
        <td rowspan="3">
            <img src="Usagi_Tired.gif" alt="Picture of a Usagi">
        </td>
        <th colspan="3">
            <h1>Character: Usagi</h1>
            <p>Illustrator: Kanahei</p>
        </th>
    </tr>
    <tr>
        <th>Color</th>
        <th>Type</th>
        <th>Best friends</th>
    </tr>
    <tr>
        <td>Light Pink</td>
        <td>Rabbit</td>
        <td>Piske</td>
    </tr>
</table>
```

> ⭐ เคล็ดลับจำสอบตารางที่มี `rowspan`/`colspan`: ให้ไล่ทีละ `<tr>` ว่ามีกี่ช่อง ถ้าแถวบนกินพื้นที่ `rowspan="3"` ลงมา แถวถัดไปอีก 2 แถวต้อง **ลดจำนวน `<td>`/`<th>` ลง** ไม่ต้องเขียนซ้ำในตำแหน่งที่ถูกกินไปแล้ว
