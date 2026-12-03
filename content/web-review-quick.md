# ITDS241 · สรุปทางลัดก่อนสอบ

> 🧠 [แผนทบทวนฉบับเต็ม](#web-review) · [ฝึกทำข้อสอบทฤษฎี (#exam:web-theory)](#exam:web-theory)

## 🗺️ ทางลัดเข้าแต่ละบท (Quick Links)

| บท | เนื้อหาหลัก | อ่านเต็ม | สรุปก่อนสอบ | แบบฝึก |
|---|---|---|---|---|
| **L1** | Web, HTTP, HTML พื้นฐาน | [L1](#web-01) | [Quick](#web-01-quick) | [Quiz](#web-01-quiz) |
| **L2** | Media, Forms, GET/POST, Semantic | [L2](#web-02) | [Quick](#web-02-quick) | [Quiz](#web-02-quiz) |
| **L3** | CSS Selectors, Cascade, Box Model | [L3](#web-03) | [Quick](#web-03-quick) | [Quiz](#web-03-quiz) |
| **L4** | Flexbox, Responsive, Bootstrap | [L4](#web-04) | [Quick](#web-04-quick) | [Quiz](#web-04-quiz) |
| **L5** | JS Variables, Types, Control Flow | [L5](#web-05) | [Quick](#web-05-quick) | [Quiz](#web-05-quiz) |
| **L6** | Functions, Scope, OOP, DOM & Events | [L6](#web-06) | [Quick](#web-06-quick) | [Quiz](#web-06-quiz) |
| **L9** | Node.js, Event Loop, Modules, `http` | [L9](#web-09) | [Quick](#web-09-quick) | [Quiz](#web-09-quiz) |
| **L10** | Express, Router, Static, Query/Body | [L10](#web-10) | [Quick](#web-10-quick) | [Quiz](#web-10-quiz) |
| **L11** | `.env`, Cookies, Session, MySQL | [L11](#web-11) | [Quick](#web-11-quick) | [Quiz](#web-11-quiz) |
| **L12** | HTTP, JSON, REST, Fetch/XHR | [L12](#web-12) | [Quick](#web-12-quick) | [Quiz](#web-12-quiz) |
| **L13** | CRUD API, CORS, JWT, Axios | [L13](#web-13) | [Quick](#web-13-quick) | [Quiz](#web-13-quiz) |
| **L14** | React, JSX, Props, State, Lifecycle | [L14](#web-14) | [Quick](#web-14-quick) | [Quiz](#web-14-quiz) |

*(หมายเหตุ: บท 7–8 ไม่อยู่ในชุดไฟล์สไลด์)*

## 🧠 5 แกนหลักที่ต้องตอบได้ทันที
1. **Front-end (L1–L6):** HTML โครงสร้าง · CSS จัดหน้า (Specificity: Inline > ID > Class > Tag) · JS เติมตรรกะและแก้ DOM ผ่าน Events
2. **Node & Express (L9–L10):** Node.js รันบน V8 (ไม่มี DOM/`window`) แบบ Single-thread Non-blocking Event Loop · Express แยก `req.query` (GET) กับ `req.body` (POST)
3. **State บน Web (L11):** HTTP เป็น Stateless → ใช้ **Cookie** (เก็บที่ browser) และ **Session** (เก็บที่ server) ช่วยจำผู้ใช้
4. **REST & Security (L12–L13):** REST ใช้ HTTP Methods (`GET`/`POST`/`PUT`/`DELETE`) + JSON · **CORS** แก้เรื่องเรียกข้าม Origin · **JWT** ใช้ยืนยันตัวตนแบบ Stateless Token
5. **React (L14):** Virtual DOM + Reconciliation · One-way binding (`props` ไหลลง, Read-Only) · `this.state` + `this.setState()` · Lifting State Up · Controlled Form (`value` + `onChange`)
