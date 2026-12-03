# L14 · สรุปก่อนสอบ

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [อ่านบทเต็ม](#web-14) · [แบบฝึกบทนี้](#web-14-quiz)

## 🧠 ต้องเข้าใจ
- **Virtual DOM & Reconciliation:** เมื่อ `state` หรือ `props` เปลี่ยน → React re-render Virtual DOM ใหม่ → เทียบหาจุดต่าง (**diffing**) → ซิงค์เข้า Real DOM เฉพาะจุดที่เปลี่ยน (**reconciliation**: create / delete / update)
- **One-way data binding:** ข้อมูลไหลทางเดียว **Parent → Child** ผ่าน `props` ทำให้ควบคุมง่ายและคาดเดาผลได้
- **CSR vs SSR:** CSR โหลด HTML เปล่าแล้วให้ browser รัน JS เติม UI; SSR pre-render บน server ช่วยให้โหลดหน้าแรกเร็วขึ้นและเหมาะกับเครื่องสเปกต่ำ
- **Props vs State:** `props` รับจาก Parent และ **Read-Only** (ห้ามแก้) · `this.state` เก็บในตัวเองและแก้ผ่าน `this.setState()`
- **Lifting State Up:** ถ้าย่อยหลายตัว (เช่น `Square` 9 ช่อง) ต้องใช้ข้อมูลร่วมกัน ให้ย้าย state ไปไว้ที่ Parent ร่วม (`Board`) แล้วส่งค่า + callback ลงไปเป็น `props`
- **Lifecycle 4 Phases:** Initial (`constructor`) → Mounting (`componentDidMount` หลัง render, ใช้เริ่ม timer) → Updating (`componentDidUpdate`) → Unmounting (`componentWillUnmount` ก่อนถูกทำลาย, ใช้ `clearInterval`)

## 📌 Syntax ที่ต้องเขียนได้

```jsx
// 1. Function Component vs Class Component
function Square(props) {
  return <button onClick={props.onClick}>{props.value}</button>;
}

class Board extends React.Component {
  constructor(props) {
    super(props);
    this.state = { squares: Array(9).fill(null), xIsNext: true };
    this.handleClick = this.handleClick.bind(this); // bind this
  }
  handleClick(i) {
    const squares = this.state.squares.slice();
    squares[i] = this.state.xIsNext ? "X" : "O";
    this.setState({ squares, xIsNext: !this.state.xIsNext });
  }
  render() { /* ... */ }
}
```

```jsx
// 2. Lists & Keys (ใส่ key ใน .map())
const items = fruits.map((fruit, index) => (
  <li key={fruit.toString()}>{index}: {fruit}</li>
));
```

```jsx
// 3. Controlled Form + Multiple Inputs ([target.name])
handleChange(e) {
  this.setState({ [e.target.name]: e.target.value });
}
handleSubmit(e) {
  e.preventDefault(); // กันหน้า reload
}
// <input name="firstname" value={this.state.firstname} onChange={this.handleChange} />
```

## ⭐ ต้องจำ
| สิ่งที่ใช้ | หน้าที่ / จุดสำคัญ |
|---|---|
| `npm create vite@latest ... -- --template react-swc` | สร้างโปรเจกต์ React ด้วย Vite + SWC |
| `ReactDOM.createRoot(...).render(<App />)` | ผูก React app เข้ากับ `#root` ใน `index.html` |
| `React.createElement(tag, props, children)` | สิ่งที่ JSX แปลงไปเป็นเบื้องหลัง |
| `{ expression }` | แทรกตัวแปร / JS expression ใน JSX |
| `componentDidMount()` | รันหลัง render ครั้งแรก (เช่น `setInterval`) |
| `componentWillUnmount()` | รันก่อน component ถูกทำลาย (เช่น `clearInterval`) |
| `bind(this)` / `fn = () => {}` | ผูก `this` ให้ method ใน Class Component |
| `key` prop | unique identifier ใน `.map()` ช่วย React ติดตาม item |
| `value` + `onChange` | หัวใจของ Controlled Component (`input`, `textarea`, `select`) |

## ⚠️ มักสับสน
- JSX ใช้ **`className`** (ไม่ใช่ `class`) และ Event ใช้ **camelCase** (`onClick={fn}` ไม่ใช่ `onclick="fn()"`)
- ใน React **ใช้ `return false;` หยุด default behavior ไม่ได้** ต้องเรียก **`e.preventDefault()`**
- Method ใน Class Component **ไม่ bind `this` ให้อัตโนมัติ** — ถ้าลืม `bind` หรือ arrow function, `this` จะเป็น `undefined`
- **`<textarea>` ใน React** ใช้ attribute `value={...}` เหมือน `<input>` ไม่ใช่ใส่ข้อความเป็น children
- อย่าสลับ **`key`** (บอกตัวตน item ใน `.map()`) กับ **`name`** (แยกช่อง input ในฟอร์ม)
