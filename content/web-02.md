# L2 · Intro to HTML/HTML5 (Part II): Media, Forms & Semantic Layout

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#web-02-quiz) · [สรุปก่อนสอบ](#web-02-quick) · [ทบทวนทฤษฎี ITDS241](#web-review)

## ภาพรวมของบท

ต่อจาก HTML พื้นฐานในบทที่ 1 บทนี้เจาะลึกความสามารถสำคัญของ **HTML5** ที่ใช้สร้างเว็บแอปพลิเคชันจริง 3 เรื่องใหญ่ คือ **สื่อมัลติมีเดีย** (`<audio>`, `<video>`, `<iframe>`), **ฟอร์มรับข้อมูลและตรวจสอบค่า** (`<form>`, `<input>` แบบต่าง ๆ, Validation, GET vs POST) และ **Semantic Elements** สำหรับจัดวางโครงสร้างหน้าเว็บให้มีความหมายทั้งต่อ Browser, Screen Reader และ Search Engine

**เป้าหมายของบท (Course Objectives)**
- เข้าใจการแทรกสื่อเสียง วิดีโอ และ YouTube ด้วยแท็ก HTML5 (`<audio>`, `<video>`, `<iframe>`)
- สร้าง HTML Form พร้อมเลือกใช้ Form elements และกำหนด Form Validation ด้วย HTML5 attributes ได้
- อธิบายความแตกต่างของการส่งข้อมูลแบบ `GET` และ `POST` ได้
- ใช้ HTML5 Semantic Elements วางโครงสร้างหน้าเว็บ (Web Layout) ได้อย่างเหมาะสม

**ลำดับเนื้อหา:** HTML Media (Audio, Video, YouTube) → HTML Forms & Form Elements → Form Validation (HTML5 Attributes & Regex `pattern`) → Form Submission (`action`, `method`: GET vs POST) → Semantic Elements & Basic Web Layouts

> 🔗 ภาพใหญ่: หน้าเว็บไม่ใช่แค่ข้อความนิ่ง ๆ อีกต่อไป — `<audio>`/`<video>` ทำให้เล่นสื่อได้โดยไม่ต้องพึ่งปลั๊กอินอย่าง Flash, `<form>` ทำหน้าที่รับ input และเช็กความถูกต้องเบื้องต้นฝั่ง client ก่อนส่งเข้า server ผ่าน `GET`/`POST`, ส่วน Semantic Elements (`<header>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`) ช่วยจัดโครงสร้างหน้าเว็บให้เป็นระเบียบพร้อมต่อยอดด้วย CSS ในบทถัดไป

---

## 1. HTML5 Media: Audio, Video และ YouTube

### 🔹 `<audio>` และ `<video>`

ก่อนยุค HTML5 การเล่นเสียงหรือวิดีโอบนเว็บต้องพึ่งปลั๊กอินเสริม (เช่น Flash) แต่ HTML5 มีแท็กมาให้ในตัว:

| แท็ก | ฟอร์แมตที่รองรับ | Attributes สำคัญ |
|---|---|---|
| `<audio>` | **MP3, WAV, OGG** | `controls` (ปุ่ม play/pause/เสียง), `autoplay` (เล่นอัตโนมัติ) |
| `<video>` | **MP4, WebM, OGG** | `width`, `height`, `controls`, `autoplay` |

```html
<!-- Audio -->
<audio controls autoplay>
    <source src="LetItGo.mp3" type="audio/mp3">
    Your browser does not support the audio tag.
</audio>

<!-- Video (ใส่หลาย <source> เผื่อ browser ไม่รองรับบางฟอร์แมต) -->
<video width="320" height="240" controls autoplay>
    <source src="small.mp4" type="video/mp4">
    <source src="small.ogg" type="video/ogg">
    Your browser does not support the video tag.
</video>
```

> 📌 ข้อสังเกต: ข้อความด้านใน `<audio>...</audio>` หรือ `<video>...</video>` จะแสดงก็ต่อเมื่อ Browser ของผู้ใช้ไม่รองรับแท็กนั้น

### 🔹 ฝังวิดีโอ YouTube ด้วย `<iframe>`

ใช้แท็ก `<iframe>` ร่วมกับ `src` ที่ชี้ไปยังลิงก์ embed พร้อม **YouTube Video ID**:

```html
<iframe width="320" height="240"
    src="https://www.youtube.com/embed/62bIsvRcPv0">
</iframe>
```

---

## 2. HTML Forms & Form Elements

### 🔹 `<form>` คืออะไร?

> 📌 **Definition:** **HTML Form** (`<form>...</form>`) คือกลุ่มของชุดคำสั่งที่ใช้สำหรับ **รับข้อมูล (Input) จากผู้ใช้** โดยองค์ประกอบทุกตัวของฟอร์ม (เช่น `<input>`, `<textarea>`, `<select>`, `<button>`) ต้องอยู่ภายในแท็ก `<form>`

```html
<form>
    <fieldset>
        <legend>Student Information</legend>
        <label for="txtStudentID">Student ID</label><br>
        <input type="text" id="txtStudentID"><br>

        <label for="txtName">Name</label><br>
        <input type="text" id="txtName"><br>

        <label for="cldBD">Birth Date</label><br>
        <input type="date" id="cldBD"><br>

        <button type="submit">Submit</button>
    </fieldset>
</form>
```

### 🔹 แท็กหลักภายใน `<form>`

| Tag | หน้าที่ |
|---|---|
| `<input>` | ช่องรับข้อมูลจากผู้ใช้ (เปลี่ยนหน้าตาได้ตาม attribute `type`) |
| `<label>` | ป้ายชื่อของช่อง input ใช้คู่กับ `for="idของinput"` เพื่อบอกความหมายและช่วย Screen Reader |
| `<textarea>` | ช่องกรอกข้อความ **หลายบรรทัด** กำหนดขนาดด้วย `rows` และ `cols` |
| `<select>` + `<option>` | เมนู Drop-down list ใช้ `selected` ใน `<option>` เพื่อกำหนดค่าเริ่มต้น |
| `<button>` | ปุ่มกด แบ่งเป็น 3 `type`: `submit` (ส่งฟอร์ม), `reset` (ล้างค่ากลับเริ่มต้น), `button` (ปุ่มทั่วไปไว้เรียกฟังก์ชัน JS) |
| `<fieldset>` + `<legend>` | ตีกรอบจัดกลุ่ม elements ที่เกี่ยวข้องกันในฟอร์ม โดยมี `<legend>` เป็นหัวข้อของกรอบ |

### 🔹 `<input>` ชนิดต่าง ๆ (Input Types)

1. **`type="text"`**: ช่องข้อความบรรทัดเดียว
2. **`type="password"`**: ช่องรหัสผ่านบรรทัดเดียว ตัวอักษรจะถูกซ่อน (masked)
3. **`type="radio"`**: ปุ่มวงกลม **เลือกได้เพียง 1 ตัวเลือกเท่านั้น**
   - ⚠️ ต้องตั้ง `name` **ให้เหมือนกันทั้งกลุ่ม** และใช้ `checked` เพื่อเลือกค่าเริ่มต้น
4. **`type="checkbox"`**: กล่องสี่เหลี่ยม **เลือกได้หลายตัวเลือก**
   - ⚠️ ตั้ง `name` ให้เหมือนกันเพื่อจัดกลุ่ม และใช้ `checked` เพื่อติ๊กค่าเริ่มต้น
5. **`type="tel"`**: ช่องเบอร์โทรศัพท์ ใช้คู่กับ `pattern` (Regular Expression) เพื่อตรวจรูปแบบตอนกด submit
6. **`type="email"`**: ช่องอีเมล Browser จะตรวจรูปแบบอีเมลให้อัตโนมัติตอน submit
7. **`type="date"`** (และ `week`, `month`, `time`, `datetime-local`): แสดงปฏิทินให้เลือกวันที่ จำกัดช่วงได้ด้วย `min` และ `max` (เช่น `max="2010-01-01"`)

```html
<!-- Radio: เลือกได้ข้อเดียว (name เดียวกัน) -->
Blood Group:<br>
<input type="radio" name="bloodGr" value="A" checked>A<br>
<input type="radio" name="bloodGr" value="B">B<br>

<!-- Checkbox: เลือกได้หลายข้อ -->
<input type="checkbox" name="food" value="SW">Sandwich<br>
<input type="checkbox" name="food" value="FC">Fried Chicken<br>

<!-- Textarea & Select -->
<textarea rows="3" cols="20">Input your Thai Address here</textarea>

<select name="majors">
    <option value="CS">Comp.Sci.</option>
    <option value="IT" selected>Info.Tech.</option>
</select>
```

> ⭐ จำง่าย ๆ: `<label for="x">` ต้องจับคู่กับ `id="x"` ของ `<input>` ส่วนการส่งข้อมูลเข้า server จะอ้างอิงจาก attribute **`name`** และ **`value`**

---

## 3. Form Validation (การตรวจสอบข้อมูลฝั่ง Client)

**คืออะไร?** เมื่อผู้ใช้กรอกข้อมูล Browser จะตรวจสอบว่าข้อมูลตรงตามรูปแบบและเงื่อนไขที่กำหนดหรือไม่ ก่อนที่จะส่งไปที่ Server

การตรวจสอบฝั่ง Client ทำได้ 2 วิธี:
1. **HTML5 Form Attributes** (ไม่ต้องเขียนโค้ด JS)
2. **JavaScript** (ปรับแต่งเงื่อนไขซับซ้อนได้ตามต้องการ)

### 🔹 HTML5 Restriction Attributes

| Attribute | หน้าที่ |
|---|---|
| `min` / `max` | กำหนดค่าต่ำสุด / สูงสุด ของ `<input>` (เช่น ตัวเลข หรือ วันที่) |
| `pattern` | กำหนด **Regular Expression (Regex)** ที่ค่าที่กรอกต้องตรงตามรูปแบบ |
| `title` | ข้อความคำอธิบาย/คำแนะนำรูปแบบ (แสดงเมื่อกรอกไม่ตรง `pattern`) |
| `placeholder` | ข้อความตัวอย่างจาง ๆ ในช่องก่อนผู้ใช้พิมพ์ |
| `required` | บังคับว่า **ต้องกรอกช่องนี้** ก่อนกด submit |

### 🔹 ตัวอย่าง Regular Expression (`pattern`) ที่ควรรู้จัก

| Pattern | ความหมาย | ตัวอย่างที่ผ่าน |
|---|---|---|
| `[0-9]{3}-[0-9]{3}-[0-9]{4}` | ตัวเลขรูปแบบ `XXX-XXX-XXXX` | `081-234-5678` |
| `[A-Za-z]{3}` | ตัวอักษรภาษาอังกฤษ 3 ตัวเท่านั้น | `THA`, `tha`, `Tha` |
| `[A-Z]{5,}` | ตัวพิมพ์ใหญ่อย่างน้อย 5 ตัวขึ้นไป | `HELLO`, `WORLD` |
| `.{2,4}` | อักขระใด ๆ 2 ถึง 4 ตัว | `$o`, `Wh@+`, `T0o` |
| `[0-9]{2}88[0-9]{3}` | ตัวเลข 7 หลักที่ตรงกลางเป็น `88` (`##88###`) | `5088111`, `6288999` |

```html
<form>
    Mobile: <input type="tel" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" title="Mobile: XXX-XXX-XXXX"><br>
    E-mail: <input type="email" name="userid" placeholder="Your e-mail" required title="Required e-mail"><br>
    Country code: <input type="text" pattern="[A-Z]{3}" title="A country code with three alphabet"><br>
    <button type="submit">Submit</button>
</form>
```

---

## 4. Form Submission (`action`, `method`: GET vs POST)

**ขั้นตอนการทำงานเมื่อผู้ใช้กด Submit:**
1. Browser ตรวจสอบ **Form Validation** ก่อน
2. ถ้า **ไม่ผ่าน** → แสดงข้อความเตือน ไม่ส่งข้อมูล
3. ถ้า **ผ่าน** → ส่งข้อมูลไปยังปลายทางที่ระบุใน attribute `action` ด้วยวิธี HTTP ที่ระบุใน attribute `method` (`GET` หรือ `POST`)

| เปรียบเทียบ | `method="GET"` | `method="POST"` |
|---|---|---|
| **การส่งข้อมูล** | แนบข้อมูลไปกับ **URL** ในรูป `name=value` (Query String) | แพ็กข้อมูลซ่อนไว้ใน **HTTP Packet Body** |
| **การมองเห็น** | เห็นข้อมูลทั้งหมดบน Address Bar ของ Browser | ไม่แสดงข้อมูลบน URL |
| **เหมาะกับ** | การค้นหา, ดึงข้อมูลทั่วไป | ข้อมูลสำคัญ/รหัสผ่าน, ข้อมูลปริมาณมาก |

```html
<form action="somewhere.html" method="GET">
    First name: <input type="text" name="firstname"><br>
    Last name: <input type="text" name="lastname"><br>
    <button type="submit">Submit</button>
    <button type="reset">Clear</button>
</form>
```

> ⚠️ มักสับสน: ใน `<form>` ถ้าลืมใส่ attribute **`name`** ให้กับ `<input>` ข้อมูลในช่องนั้นจะ **ไม่ถูกส่ง** ไปพร้อมฟอร์มตอน submit

---

## 5. Semantic Elements & Web Layouts

### 🔹 Semantic Elements คืออะไร?

> 📌 **Definition:** **Semantic** แปลว่า "มีความหมาย" — **Semantic Elements** ใน HTML5 คือแท็กที่ใช้แบ่งโครงสร้างของหน้าเว็บตาม **ความหมายของเนื้อหา** แทนที่จะใช้ `<div>` เต็มไปหมดเหมือนสมัยก่อน

**ข้อดีของ Semantic Elements:**
- ช่วยให้ **Screen Readers** (สำหรับผู้พิการทางสายตา) และ **Search Engines (SEO)** เข้าใจว่าส่วนไหนคือหัวเว็บ เมนู เนื้อหาหลัก หรือส่วนท้าย
- โค้ดอ่านง่ายขึ้นและนำไปจัด Layout ร่วมกับ CSS ได้สะดวก

**เปรียบเทียบแบบเก่า (`<div>`) กับแบบใหม่ (HTML5 Semantic):**
- แบบเก่า: `<div class="header">`, `<div class="menubar">`, `<div class="footer">`
- แบบ HTML5: `<header>`, `<nav>`, `<footer>`

### 🔹 6 Semantic Tags หลักที่ต้องรู้จัก

| Tag | หน้าที่และความหมาย |
|---|---|
| `<header>` | ส่วนหัวของเอกสารหรือ section (มักมีโลโก้, ชื่อเว็บ) |
| `<nav>` | แถบเมนูนำทาง (Navigation links / Menu bar) |
| `<section>` | ส่วนแบ่งเนื้อหาทั่วไปในเอกสาร (Generic section) |
| `<article>` | เนื้อหาที่สมบูรณ์จบในตัวเอง สามารถแยกไปเผยแพร่เดี่ยวได้ (เช่น บทความ, ข่าว, โพสต์, คอมเมนต์) |
| `<aside>` | เนื้อหาส่วนเสริมด้านข้าง (Sidebar) ที่เกี่ยวข้องกับเนื้อหาหลักรอบข้าง |
| `<footer>` | ส่วนท้ายของเอกสารหรือ section (เช่น ชื่อผู้เขียน, ข้อมูลติดต่อ, ลิขสิทธิ์) |

> ⭐ **`<article>` vs `<section>`:** `<article>` ใช้กับเนื้อหาที่ **independent / self-contained** (ยกไปวางเว็บอื่นก็ยังอ่านรู้เรื่อง เช่น blog post, news feed) ส่วน `<section>` ใช้แบ่งหมวดหมู่ในหน้าเว็บ — ทั้งสองแท็กสามารถ **ซ้อนกันได้ทั้งคู่** (`<article>` อยู่ใน `<section>` หรือ `<section>` อยู่ใน `<article>` ก็ได้)

### 🔹 ตัวอย่างโครงสร้าง Layout มาตรฐาน

การออกแบบ Web Layout ควรปรับจำนวนคอลัมน์ตามขนาดอุปกรณ์ (**Responsive**):
- **Mobile:** 1 คอลัมน์เรียงลงมา
- **Tablet / Laptop:** 2 คอลัมน์
- **Desktop:** 3 คอลัมน์ (ซ้าย - กลาง - ขวา)

```html
<body>
    <header>
        <h1>Header</h1>
    </header>
    <nav>
        <a href="#">Link1</a>
        <a href="#">Link2</a>
        <a href="#">Link3</a>
    </nav>
    <article class="row">
        <article class="column">
            <h2>Column 1</h2>
            <p>Content...</p>
        </article>
        <article class="column">
            <h2>Column 2</h2>
            <p>Content...</p>
        </article>
        <article class="column">
            <h2>Column 3</h2>
            <p>Content...</p>
        </article>
    </article>
    <footer>
        <p>Posted by: J.K.</p>
    </footer>
</body>
```

> 📌 หมายเหตุ: ตัวอย่าง HTML Layout ข้างบนถ้ายังไม่ใส่ CSS หน้าเว็บจะแสดงผลเรียงต่อกันเป็นแนวตั้งจากบนลงล่างทั้งหมด เราจึงต้องใช้ **CSS** ในบทที่ 3 มาช่วยจัดสี ขนาด และวางคอลัมน์ให้สวยงาม
