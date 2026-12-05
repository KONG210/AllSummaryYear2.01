# Final · Part 2.1: Detailed DFD (ขั้นตอนการวาด + Balancing การตรวจสมดุล + จับผิด Error)

> ⚡ **สรุป 10 วิ:** ข้อสอบ Part 2 (25 คะแนน) ออก **Detailed DFD (Data Flow Diagram — แผนภาพการไหลของข้อมูลเชิงรายละเอียด)** ให้วาด/แตกจาก **Level 0 (Context Diagram — แผนภาพบริบท)** → **Level 1 (Detailed DFD — แผนภาพรายละเอียดระดับ 1)** และตรวจหาจุดผิด **จำ 4 สัญลักษณ์ + กฎ Balancing (การตรวจสมดุล) + 3 Holes (Black Hole / Miracle / Gray Hole)** ให้แม่น

![ขั้นตอน Detailed DFD และ Error Detection](assets/se-final/se-dfd-steps.jpg)

## 1. รู้จัก 4 สัญลักษณ์พื้นฐานของ DFD (Data Flow Diagram — แผนภาพการไหลของข้อมูล)

| สัญลักษณ์ | ชื่อเรียก | หน้าที่ | กฎการตั้งชื่อ |
|---|---|---|---|
| **สี่เหลี่ยมผืนผ้า** | **External Entity (เอนทิตีภายนอก)** | ผู้ใช้หรือระบบภายนอกที่ส่ง/รับข้อมูล | คำนาม (เช่น `Student`, `Finance`) |
| **วงกลม / สี่เหลี่ยมมุมมน** | **Process (กระบวนการประมวลผล)** | ขั้นตอนการประมวลผลข้อมูล (มีเลขกำกับ เช่น `0`, `1.0`, `2.0`) | **กริยา + กรรม** (เช่น `Validate Request`, `Process Billing`) |
| **สี่เหลี่ยมเปิดด้านข้าง** | **Data Store (แหล่งจัดเก็บข้อมูล)** | แหล่งเก็บข้อมูล (มีรหัส `D1`, `D2`) | คำนามพหูพจน์/ชื่อแฟ้ม (เช่น `D1: Course Catalog`) |
| **ลูกศร** | **Data Flow (เส้นทางการไหลของข้อมูล)** | ทิศทางการไหลของข้อมูลระหว่างองค์ประกอบ | **คำนาม/นามวลีเท่านั้น (ห้ามเป็นคำกริยา!)** |

---

## 2. ขั้นตอนการวาด Detailed DFD (Level 0 → Level 1) ทีละขั้น

### ขั้นที่ 1: วาด Level 0 (Context Diagram — แผนภาพบริบท)
- มี **Process (กระบวนการ) ใหญ่เพียงอันเดียว** คือหมายเลข `0` (ชื่อระบบทั้งหมด)
- **ห้ามใส่ Data Store (แหล่งจัดเก็บข้อมูล) ใน Level 0!**
- ลาก **Data Flow (เส้นทางการไหลของข้อมูล)** เชื่อมระหว่าง **External Entities (เอนทิตีภายนอก)** กับ **Process `0`** ให้ครบทุกเส้นทางเข้า-ออก

### ขั้นที่ 2: แตก Process `0` ออกเป็น Level 1 (Detailed DFD — แผนภาพรายละเอียดระดับ 1)
- แตก Process `0` เป็น Process ย่อย `1.0`, `2.0`, `3.0`, ...
- **เพิ่ม Data Store (`D1`, `D2`, ... — แหล่งจัดเก็บข้อมูล)** เข้ามาเก็บ/อ่านข้อมูลระหว่าง Process ย่อย
- เชื่อม Data Flow ระหว่าง Process ย่อยด้วยกัน และระหว่าง Process ย่อยกับ Data Store (แยกลูกศรทิศทางเดียวสำหรับการอ่านและเขียนให้ชัดเจน)

### ขั้นที่ 3: ตรวจ Balancing (การตรวจสมดุล) ระหว่าง Level 0 กับ Level 1
> 📌 **กฎ Balancing (การตรวจสมดุล):** เส้น Data Flow ทั้งหมดที่เข้า-ออกจาก **External Entities (เอนทิตีภายนอก)** ใน **Level 1** ต้องมี **ชื่อ จำนวน และทิศทางตรงกับ Level 0 เป๊ะ!** ห้ามงอกใหม่หรือหายไปโดยไม่มีใน Level 0

```mermaid
flowchart LR
    subgraph L0["Level 0: Context Diagram"]
        E1_0["Student"] -->|"Registration Request"| P0(["0: Course Registration System"])
        P0 -->|"Enrollment Receipt"| E1_0
        P0 -->|"Tuition Invoice"| E2_0["Finance"]
        E2_0 -->|"Payment Confirmation"| P0
    end

    subgraph L1["Level 1: Detailed DFD (Balanced)"]
        E1_1["Student"] -->|"Registration Request"| P1(["1.0 Validate Request"])
        P1 -->|"Valid Request"| P2(["2.0 Process Billing"])
        D1[("D1: Course Catalog")] -->|"Course Info"| P1
        P1 -->|"Updated Course Quota"| D1
        P2 -->|"Tuition Invoice"| E2_1["Finance"]
        E2_1 -->|"Payment Confirmation"| P2
        P2 -->|"Paid Order"| P3(["3.0 Confirm Enrollment"])
        P3 -->|"Enrollment Record"| D2[("D2: Enrollment DB")]
        P3 -->|"Enrollment Receipt"| E1_1
    end
```

---

## 3. ขั้นที่ 4: เช็กลิสต์จับผิด DFD (Error Detection — การตรวจจับข้อผิดพลาด) — ออกสอบบ่อยมาก!

| ประเภทข้อผิดพลาด | ลักษณะที่เจอในรูป | วิธีแก้ให้ถูก |
|---|---|---|
| **Black Hole (หลุมดำ)** | Process มีแต่ **Input (ลูกศรเข้า) อย่างเดียว ไม่มี Output (ลูกศรออก) เลย** | ต้องเพิ่ม **Output Data Flow (เส้นทางข้อมูลออก)** ออกจาก Process |
| **Miracle (ปาฏิหาริย์)** | Process มีแต่ **Output (ลูกศรออก) อย่างเดียว ไม่มี Input (ลูกศรเข้า) เลย** | ต้องเพิ่ม **Input Data Flow (เส้นทางข้อมูลเข้า)** เข้า Process |
| **Gray Hole (หลุมเทา)** | **Input (ข้อมูลเข้า)** ที่มีอยู่ไม่เพียงพอที่จะผลิต **Output (ข้อมูลออก)** ที่ออกมา (เช่น มีแค่รหัสสินค้าแต่ออกใบเสร็จที่มีชื่อลูกค้าและยอดเงินได้โดยไม่อ่าน DB) | เพิ่ม Input หรืออ่านข้อมูลจาก **Data Store (แหล่งจัดเก็บข้อมูล)** ที่จำเป็น |
| **Illegal Direct Flows (Flow ต้องห้าม 3 คู่)** | 1) **External ↔ External**<br/>2) **Data Store ↔ Data Store**<br/>3) **External ↔ Data Store** | **ต้องวิ่งผ่าน Process (กระบวนการ) เสมอ!** ห้ามลากเชื่อมกันโดยตรงเด็ดขาด |
| **Unbalanced DFD (แผนภาพไม่สมดุล)** | Level 1 มี flow ไปหา External Entity ที่ไม่มีใน Level 0 (หรือขาดหายไป) | ปรับ Level 0 และ Level 1 ให้ตรงกัน |

> ⚠️ **ระวังข้อสอบหลอก (Exam Traps):**
> 1. **ชื่อ Data Flow (เส้นทางการไหลของข้อมูล) ต้องเป็น "คำนาม/นามวลี" เท่านั้น** — ห้ามตั้งชื่อเป็นคำกริยา เช่น ❌ `"Save Record"` → ต้องใช้ ✅ `"Enrollment Record"`
> 2. **การตรวจ Balancing ของ Level 2 (ระดับย่อยถัดไป):** ถ้าโจทย์ให้แตก Process `3.0` ใน Level 1 ออกเป็น **Level 2 (`3.1, 3.2, ...`)** ให้ตรวจ Balancing กับ **Parent Process `3.0` ใน Level 1** (ไม่ใช่ตรวจข้ามไปที่ Level 0!)

> ⭐ **ฝึกทำเพิ่มจากโจทย์จริง & Lab Q2:** [◈ ฝึกทำ DFD: Zoo Ticketing (Level 0 → 1 → 2) (#dfdlab)](#dfdlab) · [DFD Understanding (#sel-q2a)](#sel-q2a) · [DFD Error Detection (#sel-q2b)](#sel-q2b)
