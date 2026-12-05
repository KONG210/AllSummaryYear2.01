# Final · Part 2.3: White-box Path Analysis (ขั้นตอนคำนวณ + ตาราง Matrix)

> ⚡ **สรุป 10 วิ:** ข้อสอบ Part 2 (25 คะแนน) ใช้เทคนิค **White-box Testing** หาชุดเส้นทางอิสระจาก Control Flow Graph (CFG) ทำตาม **3 ขั้นตอนมาตรฐานจากสไลด์หน้า 45**: **(1) หาจำนวน = `#Decision node + 1` → (2) ลิสต์ paths ทั้งหมด → (3) สร้าง Path–Edge Matrix เพื่อเลือก Linearly Independent Set**

![ขั้นตอน White-box Path Analysis](assets/se-final/se-path-analysis-steps.jpg)

## 1. กฎ 3 ขั้นตอนในการทำ Path Analysis (สไลด์หน้า 45)

1. **Calculate the number of independent paths:**
   $$\text{Number of Independent Paths} = \text{\#Decision nodes} + 1$$
   *(นับจำนวนรูปข้าวหลามตัด $\diamondsuit$ ในกราฟ แล้วบวก 1)*
2. **List all possible paths:**
   ไล่เส้นทางที่เป็นไปได้ทั้งหมดตั้งแต่จุดเริ่มต้นจนจบ โดยระบุเป็น **ลำดับของหมายเลขเส้นเชื่อม (edges / segments)** เช่น `(1, 5, 6)`
3. **Select a linearly independent set of paths:**
   > 📌 **นิยามสำคัญ:** ชุดของ paths จะเป็น **Linearly Independent** ก็ต่อเมื่อ **แต่ละ path ที่เลือกเพิ่มเข้ามา ต้องมีอย่างน้อย 1 edge ใหม่ ที่ยังไม่เคยปรากฏใน paths ก่อนหน้าเลย**

---

## 2. ตัวอย่างทำจริง (ตามสไลด์ Final Recap หน้า 45 เป๊ะ!)

ดูโครงสร้าง Control Flow Graph (CFG) ที่มี Decision nodes `C1`, `C2` และ Statement nodes `S1`, `S2` พร้อมหมายเลข edge `1` ถึง `6`:

```mermaid
flowchart TD
    C1{"C1 (Decision 1)"} -->|"edge 1 (False)"| J1(( ))
    C1 -->|"edge 2 (True)"| S1["S1"]
    S1 -->|"edge 3"| J1
    J1 --> C2{"C2 (Decision 2)"}
    C2 -->|"edge 4 (False)"| J2(( ))
    C2 -->|"edge 5 (True)"| S2["S2"]
    S2 -->|"edge 6"| J2
    J2 --> END(["End"])
```

### ขั้นที่ 1: คำนวณจำนวน Independent Paths
- ในกราฟมี Decision nodes = **2 จุด** (`C1` และ `C2`)
- ดังนั้น จำนวน Independent Paths = `2 + 1` = **3 paths** *(หมายเหตุ: ในตารางสไลด์หน้า 45 ลิสต์มาทั้งหมด 4 paths ที่เป็นไปได้ เพื่อแสดงให้ดูว่า path ไหนบ้างที่เลือกเป็นชุดอิสระได้)*

### ขั้นที่ 2: ลิสต์ Possible Paths ทั้งหมด (ระบุด้วย Edges 1–6)
- **path 1:** edges `(1, 5, 6)` — ผ่าน `C1` (edge 1) → `C2` (edge 5) → `S2` (edge 6)
- **path 2:** edges `(1, 4)` — ผ่าน `C1` (edge 1) → `C2` (edge 4)
- **path 3:** edges `(2, 3, 4)` — ผ่าน `C1` (edge 2) → `S1` (edge 3) → `C2` (edge 4)
- **path 4:** edges `(2, 3, 5, 6)` — ผ่าน `C1` (edge 2) → `S1` (edge 3) → `C2` (edge 5) → `S2` (edge 6)

### ขั้นที่ 3: สร้าง Path–Edge Matrix เพื่อเลือก Linearly Independent Set

| Path | Edge 1 | Edge 2 | Edge 3 | Edge 4 | Edge 5 | Edge 6 | Edge ใหม่ที่แนะนำเข้ามา | เลือกไหม? |
|---|---|---|---|---|---|---|---|---|
| **path 1** | **1** | | | | **1** | **1** | `1, 5, 6` (ตั้งต้น) | ✅ เลือก |
| **path 2** | 1 | | | **1** | | | **`4`** (edge ใหม่!) | ✅ เลือก |
| **path 3** | | **1** | **1** | 1 | | | **`2, 3`** (edge ใหม่!) | ✅ เลือก |
| **path 4** | | 1 | 1 | | 1 | 1 | *ไม่มี edge ใหม่* (ซ้ำ 1..6 ครบแล้ว) | ❌ ไม่ต้องเลือก |

**สรุปคำตอบ:**
- จำนวน Independent Paths ที่ต้องการ = `#Decision + 1 = 2 + 1 = 3 paths`
- ชุด Linearly Independent Set ที่ครอบคลุมทุก edge (`1–6`) คือ **`{path 1, path 2, path 3}`**
- จากนั้นจึงออกแบบ Test Case (ค่า input ที่ทำให้เงื่อนไข `C1`, `C2` เป็น True/False) ให้ครบทั้ง 3 paths

> ⭐ **ฝึกทำเพิ่มจาก Lab Q2:** [Unit Test (ECP, BVA, Path Analysis)](#sel-q2d)
