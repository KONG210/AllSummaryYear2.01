# L14 · Introduction to React 1

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [สรุปก่อนสอบ](#web-14-quick) · [แบบฝึกบทนี้](#web-14-quiz)

## ภาพรวมของบท

บทนี้เป็นการเริ่มต้นเขียนเว็บด้วย **React** โดยเรียนรู้ผ่านการสร้างเกม **Tic Tac Toe** แล้วค่อยเจาะลึกแนวคิดหลักของ React ตั้งแต่ Virtual DOM, JSX, Components & Props, State & Lifecycle, Event Handling, Lists & Keys ไปจนถึง Controlled Forms

**เป้าหมายของบท (Class Objectives)**
- อธิบายแนวคิดพื้นฐานของ React (Virtual DOM, One-way Data Binding, CSR vs SSR) ได้
- สร้างและประกอบ Web Application พื้นฐานด้วย React Components, JSX, Props, State, Events, Lists และ Forms ได้

**ลำดับเนื้อหา:** Tic Tac Toe & Lifting State Up → แนวคิดหลักของ React (Virtual DOM / Binding / SSR) → JSX → Components & Props → State & Lifecycle → Event Handling → Lists & Keys → Controlled Forms

> 🔗 ภาพใหญ่: React แยกหน้าเว็บเป็นชิ้นเล็ก ๆ ที่เรียกว่า **Component** ข้อมูลจากแม่ส่งให้ลูกผ่าน **Props** (อ่านอย่างเดียว) ส่วนข้อมูลที่เปลี่ยนได้ภายในตัวเองเก็บใน **State** (`this.state` / `this.setState`) และเมื่อ State หรือ Props เปลี่ยน React จะเทียบ **Virtual DOM** เพื่ออัปเดตเฉพาะจุดที่เปลี่ยนจริงบนหน้าเว็บ

---

## 1. เริ่มต้นโปรเจกต์ React (ด้วย Vite)

ในคอร์สนี้เราสร้างโปรเจกต์ React ผ่าน `npm` และ **Vite** (พร้อม **SWC** — Speedy Web Compiler ที่เขียนด้วย Rust ช่วย transpile และ bundle JS/JSX ได้เร็วมาก)

```bash
npm create vite@latest mytictactoe -- --template react-swc
cd mytictactoe
npm install
npm run dev
```

**โครงสร้างไฟล์หลักที่ต้องรู้จัก**
- `index.html`: มี container หลัก เช่น `<div id="root"></div>`
- `main.jsx`: จุดเริ่มต้นที่นำ `<App />` ไป render ลงใน `root`
- `App.jsx`: Component หลักของแอป

```jsx
// main.jsx
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

> 💡 `<React.StrictMode>` ช่วยตรวจจับ bug ตั้งแต่ช่วงพัฒนา (development-only checks) โดยไม่กระทบหน้าเว็บจริงตอน production

---

## 2. แนวคิดหลักของ React (Aspects of React)

> 📌 **Definition:** React คือ **open-source JavaScript library/framework สำหรับสร้าง UI** ที่ใช้แนวคิด **Virtual DOM** เพื่ออัปเดตเฉพาะส่วนของหน้าเว็บที่จำเป็นต้องเปลี่ยน

### 🔹 Virtual DOM, Diffing และ Reconciliation

**ปัญหาของ DOM ปกติ:** การแก้ Real DOM โดยตรงช้า และ framework แบบเดิมมักอัปเดต DOM มากเกินจำเป็น
**ทางแก้ของ React:** สร้าง **Virtual DOM** ซึ่งเป็นภาพจำลองของ DOM เก็บไว้ในหน่วยความจำ (memory) — การแก้ Virtual DOM เร็วมากเพราะยังไม่ได้วาดลงหน้าจอจริง

**5 ขั้นตอนเมื่อข้อมูลเปลี่ยน:**
1. **State or Prop Change:** ค่า `state` หรือ `props` เปลี่ยน (เช่น ผู้ใช้คลิกปุ่ม)
2. **Re-render:** React สร้าง Virtual DOM tree ชุดใหม่ขึ้นมาแทน UI ล่าสุด
3. **Virtual DOM Comparison (Diffing):** นำ Virtual DOM ใหม่มาเทียบกับ Virtual DOM ก่อนหน้า
4. **Determining Differences:** หาจุดต่าง (diffs) ที่น้อยที่สุดที่ต้องแก้
5. **Reconciliation:** นำจุดต่างไปซิงค์กับ **Real DOM** เฉพาะจุดที่เปลี่ยนจริง ได้แก่:
   - **Element Creation** — สร้าง element ใหม่ที่เพิ่มเข้ามา
   - **Element Deletion** — ลบ element ที่ไม่มีใน Virtual DOM ใหม่
   - **Element Update** — อัปเดตเฉพาะข้อความหรือ attribute ที่เปลี่ยน

> ⭐ จำง่าย ๆ: Virtual DOM = "แบบร่างในหัว" เอาไว้เทียบหาจุดต่าง (Diffing) ก่อนส่งช่างไปซ่อม Real DOM เฉพาะจุดที่พัง (Reconciliation)

### 🔹 One-way Data Binding

- React ใช้ **One-way data binding** เป็นหลัก: ข้อมูลไหลทางเดียวจาก **Parent → Child** ผ่าน `props`
- **ข้อดี:** ควบคุมง่าย, ป้องกัน side effect ที่ไม่คาดคิด, พฤติกรรมแอปคาดเดาได้ชัดเจน

### 🔹 Client-Side Rendering (CSR) vs Server-Side Rendering (SSR)

| หัวข้อ | Client-Side Rendering (CSR) | Server-Side Rendering (SSR) |
|---|---|---|
| ทำงานที่ไหน | Browser ดาวน์โหลด HTML เปล่า ๆ แล้วรัน JS เพื่อเติม UI | Server pre-render React components เป็น HTML ส่งมาให้เลย |
| ความเร็วเปิดหน้าแรก | ช้ากว่าในช่วงแรก (ต้องรอโหลดและรัน JS) | **Initial Page Load เร็วกว่า** |
| อุปกรณ์สเปกต่ำ | กินแรงเครื่องผู้ใช้มากกว่า | **ทำงานบนเครื่องสเปกต่ำได้ดีขึ้น** |
| ความสม่ำเสมอ | ขึ้นกับ JS engine ของแต่ละ browser | ช่วยให้แสดงผลสม่ำเสมอข้าม browser |

---

## 3. JSX (JavaScript XML)

**คืออะไร?** รูปแบบไวยากรณ์ที่ให้เราเขียน markup คล้าย HTML ลงในโค้ด JavaScript ได้เลย

### 🔹 การแทรก Expression ด้วย `{}`

ใน JSX สามารถเขียน **ตัวแปร, property, หรือ JavaScript expression** ไว้ในปีกกา `{ }` ได้

```jsx
const aPerson = {
  firstName: "Wudhichart",
  lastName: "Sawangphol",
};
const aName = aPerson.firstName;

const aElement = (
  <center>
    <h1>Hello, {aName + " " + aPerson.lastName}</h1>
  </center>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(aElement);
```

> ⚠️ **ระวัง:** ใน JSX ใช้ `className` แทน `class` เพราะ `class` เป็นคำสงวนใน JavaScript

### 🔹 สร้าง Element โดยไม่ใช้ JSX (`React.createElement`)

เบื้องหลังแล้ว JSX จะถูกแปลงเป็น `React.createElement(tag, props, children)`:

```js
const aElement = React.createElement(
  "center",
  null,
  React.createElement("h1", null, `Hello, ${aName} ${aPerson.lastName}`)
);
```

---

## 4. Components และ Props

ใน React **ทุกอย่างคือ Component** — เราแบ่ง UI ออกเป็นชิ้นเล็ก ๆ ที่เป็นอิสระและนำกลับมาใช้ซ้ำได้ (reusable) และประกอบรวมกัน (Composing) เป็นหน้าใหญ่

### 🔹 2 รูปแบบของ Component (Function vs Class)

ทั้งสองแบบทำงานเหมือนกันในมุมมองของ React:

```jsx
// 1. Function Component — รับ props เป็น parameter แล้ว return JSX
function Hello(props) {
  return <h1>Hello, {props.name}</h1>;
}

// 2. Class Component — สืบทอด React.Component, อ่าน this.props, return ใน render()
class Hello extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
```

**การเรียกใช้และประกอบ Component (Composing):**

```jsx
function Composing() {
  return (
    <center>
      <Hello name="Wudhichart Sawangphol" />
      <Hello name="Jidapa Kraisangka" />
    </center>
  );
}
```

### 🔹 กฎเหล็กของ Props

> 🔥 **Props are Read-Only:** Component **ห้ามแก้ไขค่า `props` ของตัวเองเด็ดขาด** เพราะ `props` คือข้อมูลที่ Parent ส่งลงมาให้ Child อ่าน/แสดงผลเท่านั้น

---

## 5. State, Lifting State Up และ Tic Tac Toe

### 🔹 State คืออะไร?

- **State** (`this.state`) คือโครงสร้างข้อมูลภายใน component ที่ **อัปเดตค่าได้** ทำให้ component โต้ตอบกับผู้ใช้ได้ (stateful component)
- กำหนดค่าเริ่มต้นใน `constructor(props)` (ต้องเรียก `super(props)` ก่อนเสมอ)
- อัปเดตค่าด้วย **`this.setState(...)`** เพื่อให้ React รู้และ re-render UI ใหม่

```jsx
class Square extends React.Component {
  constructor(props) {
    super(props);
    this.state = { value: null };
  }

  render() {
    return (
      <button
        className="square"
        onClick={() => {
          this.setState({ value: "X" });
        }}
      >
        {this.state.value}
      </button>
    );
  }
}
```

> ⚠️ **ห้ามแก้ `this.state.value = "X"` ตรง ๆ!** ต้องใช้ `this.setState({ value: "X" })` เสมอ ไม่งั้น React จะไม่ re-render

### 🔹 Lifting State Up (ยก State ขึ้นไปไว้ที่ Parent)

**ปัญหาใน Tic Tac Toe:** ถ้าแต่ละ `Square` เก็บ `this.state.value` แยกกัน `Board` จะไม่รู้ว่าช่องไหนเป็น X/O และตรวจผู้ชนะไม่ได้

**วิธีแก้ (Lifting State Up):**
1. ย้าย `state` ที่ต้องใช้ร่วมกันขึ้นไปไว้ที่ Parent ร่วม (`Board`)
2. `Board` เก็บ `squares: Array(9).fill(null)` และ `xIsNext: true`
3. `Board` ส่งค่า `value={this.state.squares[i]}` และฟังก์ชัน `onClick={() => this.handleClick(i)}` ลงไปให้ `Square` ผ่าน `props`
4. `Square` ไม่ต้องมี `constructor` หรือ `this.state` อีกต่อไป — เปลี่ยนเป็น **Function Component** แบบง่ายได้เลย!

```jsx
// Square กลายเป็น Function Component (Stateless)
function Square(props) {
  return (
    <button className="square" onClick={props.onClick}>
      {props.value}
    </button>
  );
}

// Board เป็นเจ้าของ State และจัดการคลิก/สลับตา/หาผู้ชนะ
class Board extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      squares: Array(9).fill(null),
      xIsNext: true,
    };
  }

  handleClick(i) {
    const squares = this.state.squares.slice(); // copy array เพื่อไม่แก้ state เดิมตรง ๆ
    if (findWinner(squares) || squares[i]) {
      return; // จบเกมแล้วหรือช่องไม่ว่าง → ไม่ทำอะไร
    }
    squares[i] = this.state.xIsNext ? "X" : "O";
    this.setState({
      squares: squares,
      xIsNext: !this.state.xIsNext,
    });
  }

  renderSquare(i) {
    return (
      <Square
        value={this.state.squares[i]}
        onClick={() => this.handleClick(i)}
      />
    );
  }
}
```

| เปรียบเทียบ | Props (`props` / `this.props`) | State (`this.state`) |
|---|---|---|
| ใครเป็นเจ้าของ | Parent ส่งลงมาให้ | Component นั้นถือเอง |
| แก้ไขได้ไหม | **ไม่ได้ (Read-Only)** | **ได้** ผ่าน `this.setState()` |
| หน้าที่ | รับค่า + callback จาก Parent | เก็บข้อมูลที่เปลี่ยนตามเวลา/การคลิก |

---

## 6. Component Lifecycle (วงจรชีวิตของ Class Component)

เมื่อแอปมี component จำนวนมาก เราต้องจัดการทรัพยากร (เช่น timer, subscription) ตอน component ถูกสร้างและถูกทำลาย

**4 ช่วง (Phases) ของ Lifecycle:**

| Phase | ความหมาย | Methods ในสไลด์ |
|---|---|---|
| 1. **Initial Phase** | กำหนดค่าเริ่มต้นของ component | `getDefaultProps()`, `getInitialState()` / `constructor()` |
| 2. **Mounting Phase** | Component ถูกสร้างและนำไปแสดงผลบน DOM | `componentWillMount()` (ก่อน render), **`componentDidMount()`** (หลัง render เสร็จ) |
| 3. **Updating Phase** | Component ได้รับ `props` ใหม่ หรือ `state` เปลี่ยน | `componentWillReceiveProps()`, **`componentDidUpdate()`** (หลังอัปเดตเสร็จ) |
| 4. **Unmounting Phase** | Component กำลังจะถูกลบออกจาก DOM | **`componentWillUnmount()`** (ก่อนถูกทำลาย — ใช้เคลียร์ทรัพยากร) |

**ตัวอย่าง `DateClock` (ตั้งเวลาด้วย `setInterval` และเคลียร์ด้วย `clearInterval`):**

```jsx
class DateClock extends React.Component {
  constructor(props) {
    super(props);
    this.state = { date: new Date() };
  }

  trigger() {
    this.setState({ date: new Date() });
  }

  componentDidMount() {
    // ทำงานหลัง render ครั้งแรก → เริ่มนับเวลาทุก 1 วินาที
    this.triggerID = setInterval(() => this.trigger(), 1000);
  }

  componentWillUnmount() {
    // ทำงานก่อน component ถูกลบ → หยุด timer เพื่อคืนทรัพยากร
    clearInterval(this.triggerID);
  }

  render() {
    return (
      <center>
        <h2>Date is {this.state.date.toLocaleDateString()}</h2>
        <h2>Time is {this.state.date.toLocaleTimeString()}</h2>
      </center>
    );
  }
}
```

---

## 7. Event Handling ใน React

การจัดการ Event ใน React คล้าย DOM แต่มีจุดต่างทาง syntax ที่ต้องจำ:

| เรื่อง | HTML DOM | React (JSX) |
|---|---|---|
| ชื่อ Event | lowercase (`onclick`) | **camelCase** (`onClick`, `onChange`, `onSubmit`) |
| ค่าที่ส่งให้ | String (`"handleClick()"`) | **Function** (`{handleClick}`) |
| หยุด Default Behavior | `return false;` | **`e.preventDefault();`** (`e` คือ Synthetic Event) |
| การผูก Listener | ต้องเรียก `addEventListener` | ไม่ต้องเรียก (ผูกตอน render ได้เลย) |

```jsx
function LinkClick() {
  function handleClick(e) {
    e.preventDefault();
    console.log("This link was clicked.");
  }
  return <a href="#" onClick={handleClick}>Click me</a>;
}
```

### 🔹 การผูก `this` ใน Class Component

ใน JavaScript method ของ `class` **ไม่ได้ผูก `this` ให้อัตโนมัติ** — ถ้าส่ง `onClick={this.handleClick}` เฉย ๆ พอถูกเรียก `this` จะเป็น `undefined`!

**3 วิธีแก้ (2 วิธีแรกแนะนำเพราะประสิทธิภาพดีกว่า):**

1. **`.bind(this)` ใน Constructor (แนะนำ):**
```jsx
constructor(props) {
  super(props);
  this.state = { isClick: false };
  this.handleClick = this.handleClick.bind(this);
}
handleClick() {
  this.setState((state) => ({ isClick: !state.isClick }));
}
```

2. **Public Class Fields Syntax (Arrow function ใน class, แนะนำ):**
```jsx
handleClick = () => {
  this.setState((state) => ({ isClick: !state.isClick }));
};
```

3. **Arrow function ใน JSX `onClick`:**
```jsx
<button onClick={() => this.handleClick()}>Click</button>
```

---

## 8. Lists และ Keys

ใน React เราใช้ `.map()` ของ JavaScript แปลง array เป็นรายการ JSX elements:

```jsx
function FruitItem(props) {
  return <li>{props.item}</li>;
}

function FruitList(props) {
  const fruitItems = props.fruits.map((fruit) => (
    <FruitItem key={fruit.toString()} item={fruit} />
  ));
  return (
    <div>
      <h2>List of Fruits</h2>
      <ul>{fruitItems}</ul>
    </div>
  );
}
```

> 📌 **Key คืออะไร?** `key` คือ **unique identifier** ที่ช่วยให้ React ระบุได้ว่า item ไหนใน list ถูก **เพิ่ม, แก้ไข, หรือลบ** ไป (ควรใส่ `key` ที่ element ที่ถูกสร้างภายใน `.map()` เช่น `key={fruit.toString()}` หรือ `key={index}`)

---

## 9. Forms และ Controlled Components

ใน HTML ปกติ `<input>`, `<textarea>`, `<select>` จะเก็บค่าของตัวเองใน DOM (Uncontrolled) แต่ใน React นิยมใช้ **Controlled Component** ที่ให้ **React `this.state` เป็นตัวควบคุมค่าทั้งหมด**

**หลักการทำงานของ Controlled Component:**
1. ผูกค่าแสดงผลกับ state: `value={this.state.firstname}`
2. ผูกเหตุการณ์เมื่อพิมพ์/เลือก: `onChange={this.handleChange}` → เรียก `this.setState(...)`
3. ผูกเหตุการณ์ส่งฟอร์ม: `<form onSubmit={this.handleSubmit}>` → เรียก `e.preventDefault()` เพื่อไม่ให้หน้าเว็บ reload

```jsx
class InfoForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = { firstname: "" };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(e) {
    this.setState({ firstname: e.target.value });
  }

  handleSubmit(e) {
    e.preventDefault();
    alert(`Hello, ${this.state.firstname}`);
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <label>First Name:</label>
        <input
          type="text"
          value={this.state.firstname}
          onChange={this.handleChange}
        />
        <input type="submit" value="Submit" />
      </form>
    );
  }
}
```

### 🔹 `<textarea>`, `<select>` และ Multiple Inputs

- **`<textarea>` ใน React:** ต่างจาก HTML ที่ใส่ข้อความไว้ข้างในแท็ก — ใน React ใช้ `value={this.state.value}` และ `onChange` เหมือน `<input>`
- **`<select>` ใน React:** ใช้ `value={this.state.value}` ที่แท็ก `<select>` เพื่อบอกตัวเลือกที่ถูกเลือกอยู่ (ไม่ต้องใส่ `selected` ที่ `<option>`)
- **Multiple Inputs:** ใส่ attribute `name="..."` ให้ตรงกับชื่อ key ใน `this.state` แล้วใช้ **ES6 computed property name** `[target.name]`:

```jsx
// state: { firstname: "", lastname: "", fruit: "apple" }
handleChange(e) {
  const target = e.target;
  const value = target.value;
  const elementname = target.name;
  this.setState({
    [elementname]: value,
  });
}
```

> ⚠️ **อย่าสับสน:** `key` ใช้ระบุตัวตนของรายการใน `.map()` ส่วน `name` ใช้แยกช่อง input ในฟอร์มหลายช่อง
