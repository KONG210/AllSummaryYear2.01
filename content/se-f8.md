# Final · Part 2.2: ECP และ BVA (ขั้นตอนคิดและเขียน Test Cases)

> ⚡ **สรุป 10 วิ:** ข้อสอบ Part 2 (25 คะแนน) ใช้เทคนิค **Black-box Testing** 2 ตัวคู่กัน: **(1) ECP** แบ่งช่วง input เป็น Valid/Invalid แล้วเลือกตัวแทน 1 ค่าต่อช่วง และ **(2) 7-Point BVA** เจาะทดสอบที่ขอบเขต `min-1, min, min+1, nom, max-1, max, max+1`

![ขั้นตอน ECP และ 7-Point BVA](assets/se-final/se-ecp-bva-steps.jpg)

## 1. Equivalence Class Partitioning (ECP) — ทีละขั้นตอน

**หลักการ:** แบ่งค่า Input ทั้งหมดออกเป็นกลุ่ม (Partitions / Classes) ที่ระบบควรมีพฤติกรรมเหมือนกัน แล้วเลือก **ตัวแทนอย่างน้อย 1 ค่า** จากแต่ละกลุ่ม

### ขั้นตอนการทำ ECP
1. **อ่านเงื่อนไข Input จากโจทย์** (เช่น รับค่าคะแนนจำนวนเต็ม `0` ถึง `100`)
2. **แบ่งกลุ่ม Valid และ Invalid:**
   - **Valid Equivalence Class (EC1):** ช่วงที่รับได้ตามสเปก เช่น `0 <= score <= 100`
   - **Invalid Equivalence Class 1 (EC2):** ต่ำกว่าขอบล่าง เช่น `score < 0`
   - **Invalid Equivalence Class 2 (EC3):** สูงกว่าขอบบน เช่น `score > 100`
   - *(ถ้าโจทย์ระบุชนิดข้อมูล เช่น ห้ามทศนิยม/ตัวอักษร ให้แยก Invalid class สำหรับ non-integer ด้วย)*
3. **เขียนตาราง Test Cases:** ระบุ `Test Case ID`, `EC`, `Input`, `Expected Output`

### ตัวอย่างทำจริง (ECP): ระบบตัดเกรดรับคะแนน `0 – 100`
| Test Case | Equivalence Class | Input (`score`) | Expected Output |
|---|---|---|---|
| **TC1** | Invalid (`score < 0`) | `-5` | Error: Out of range |
| **TC2** | Valid (`0 <= score <= 100`) | `50` | Valid / Pass |
| **TC3** | Invalid (`score > 100`) | `120` | Error: Out of range |

---

## 2. Boundary Value Analysis (BVA) — สูตร 7 จุด

**หลักการ:** บั๊กมักซ่อนอยู่ที่ **ขอบ (Boundaries)** มากกว่าตรงกลางช่วง จึงต้องทดสอบค่าที่ขอบและติดขอบทั้งสองฝั่ง

### สูตร 7 จุดมาตรฐาน (7-Point BVA)
สำหรับตัวแปร 1 ตัวที่มีช่วง `[min, max]` ค่าที่ต้องทดสอบมี **7 ค่า**:

$$\text{min}-1,\quad \text{min},\quad \text{min}+1,\quad \text{nom},\quad \text{max}-1,\quad \text{max},\quad \text{max}+1$$

- **`min-1`:** นอกขอบล่าง (Invalid)
- **`min`:** ขอบล่างพอดี (Valid)
- **`min+1`:** ถัดจากขอบล่าง 1 หน่วย (Valid)
- **`nom` (Nominal):** ค่ากลางช่วงปกติ (Valid)
- **`max-1`:** ก่อนถึงขอบบน 1 หน่วย (Valid)
- **`max`:** ขอบบนพอดี (Valid)
- **`max+1`:** นอกขอบบน (Invalid)

> ⚠️ **ข้อควรระวังเมื่อมีหลายตัวแปร (เช่น `x` และ `y`):**
> - ถ้ามี $n$ ตัวแปร ใช้หลัก **Single Fault Assumption** (เปลี่ยนค่าตัวแปรทีละตัวไปที่ขอบ ส่วนตัวแปรอื่นค้างไว้ที่ `nom`)
> - จำนวน Test Cases (รวม Invalid นอกขอบ = **Robust BVA**) = $6n + 1$ (เช่น 1 ตัวแปร = 7 เคส, 2 ตัวแปร = 13 เคส)
> - ถ้าไม่รวมค่า Invalid นอกขอบ (**Standard BVA**) = $4n + 1$ (เช่น 1 ตัวแปร = 5 เคส)

### ตัวอย่างทำจริง (7-Point BVA): รับจำนวนเต็ม `1` ถึง `100` (`min = 1, max = 100, nom = 50`)
| จุดที่ทดสอบ | ค่า Input | สถานะ (Expected Result) |
|---|---|---|
| `min - 1` | `0` | **Invalid** (Error) |
| `min` | `1` | **Valid** |
| `min + 1` | `2` | **Valid** |
| `nom` | `50` | **Valid** |
| `max - 1` | `99` | **Valid** |
| `max` | `100` | **Valid** |
| `max + 1` | `101` | **Invalid** (Error) |

> ⭐ **ฝึกทำเพิ่มจาก Lab Q2:** [กรอกตาราง Lab 12 แบบในห้องเรียน (#utest:lab12)](#utest:lab12) · [สอนทำ BVA ทีละขั้น (#bvalearn:lab12)](#bvalearn:lab12) · [อ่านบท Unit Test เต็ม (#sel-q2d)](#sel-q2d)

---

## 3. วิธีทำตาราง BVA แบบ Lab 12 / Lecture 12 (ที่ออกสอบเขียนบ่อย!)

ในวิชา ITDS261/262 ของอาจารย์ เมื่อโจทย์แบ่งช่วงหลายระดับ (เช่น ราคาตั๋วตามอายุ) นิยมให้เขียนตาราง 5 คอลัมน์:
**`Class | All Cases | Belonging Cases | Reduced Class | Expected Result`**

### ขั้นตอนทำตาราง 5 คอลัมน์
1. **แบ่ง Class** จากเงื่อนไขโจทย์ + เพิ่ม **Low** (ต่ำกว่าขอบล่างสุด) และ **High** (สูงกว่าขอบบนสุด)
2. **All Cases:** ที่แต่ละขอบของ class ปกติ ให้เขียน **3 ค่า** คือ `ขอบ-1, ขอบ, ขอบ+1` (ส่วน Low/High เขียน **2 ค่า** คือ `ขอบ-1, ขอบ`)
3. **Belonging Cases:** คัดเฉพาะค่าที่ **อยู่ในช่วง Class นั้นจริง**
4. **Reduced Class:** ยุบให้เหลือแค่ **ขอบล่าง และ ขอบบน** ของแต่ละ Class (Low/High เหลือ 1 ค่า)
5. **Expected Result:** ใส่ผลลัพธ์ที่คาดหวังของแต่ละ Class (Low/High = `Unknown` หรือ `Error: Invalid input`)

### ตัวอย่างทำจริง (Lab 12): ราคาตั๋วตามอายุ (`0–11` ฟรี, `12–17` 100 บาท, `18–60` 200 บาท, `61–200` 100 บาท)

| Class | All Cases | Belonging Cases | Reduced Class | Expected Result |
|---|---|---|---|---|
| **Low** (`< 0`) | `-1, 0` | `-1` | **`-1`** | Unknown / Invalid |
| **0 – 11** | `-1, 0, 1` / `10, 11, 12` | `0, 1` / `10, 11` | **`0, 11`** | Free |
| **12 – 17** | `11, 12, 13` / `16, 17, 18` | `12, 13` / `16, 17` | **`12, 17`** | 100 Baht |
| **18 – 60** | `17, 18, 19` / `59, 60, 61` | `18, 19` / `59, 60` | **`18, 60`** | 200 Baht |
| **61 – 200** | `60, 61, 62` / `199, 200, 201` | `61, 62` / `199, 200` | **`61, 200`** | 100 Baht |
| **High** (`> 200`) | `200, 201` | `201` | **`201`** | Unknown / Invalid |

> ✍️ **สรุป Reduced Test Cases ทั้งหมด (10 ค่า):** `-1, 0, 11, 12, 17, 18, 60, 61, 200, 201`  
> 🎯 **ลองกรอกตารางนี้ด้วยตัวเอง:** [เปิดหน้ากรอกตาราง Lab 12 (#utest:lab12)](#utest:lab12)
