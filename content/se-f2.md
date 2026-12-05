# Final · Part 1.2: Design Architecture & Methodology

> ⚡ **สรุป 10 วิ:** บทนี้ตรงกับสไลด์ Final Recap หน้า 6–18 เน้นให้เห็นโครงสร้างการออกแบบตั้งแต่ **Requirements → Architecture → Detailed Design → Structure Chart** และหลักการออกแบบเชิงวิศวกรรม (**Basic Principles + Constructive Principles: Modularity, Implementability, Aesthetic**)

## 1. ความสัมพันธ์ระหว่าง Requirements, Architecture และ Detailed Design

การออกแบบซอฟต์แวร์เริ่มจาก **Requirements** เพื่อตอบคำถามว่า *"ระบบจะมีองค์ประกอบ (components) อะไรบ้าง และสัมพันธ์กันอย่างไร?"* แบ่งเป็น **2 ระดับ**:

```mermaid
flowchart LR
    REQ["Requirements (R1, R2, R3)"] -->|"กำหนดโครงสร้างภาพรวม"| ARCH["Architectural (High-Level) Design"]
    REQ -->|"เจาะจงรายละเอียด"| DET["Detailed Design (M1, M2, M3)"]
    ARCH -->|"กรอบและโครงสร้าง"| DET
```

- **Architectural (High-level) Design:** มองภาพรวมระดับระบบ แบ่ง component ใหญ่ๆ และความสัมพันธ์ระหว่างกัน
- **Detailed Design:** มาจาก **ทั้ง Requirements และ Architecture** ลงรายละเอียดภายในแต่ละ module (M1, M2, M3) เช่น โครงสร้างข้อมูลและอัลกอริทึม

---

## 2. Architectural Styles (รูปแบบสถาปัตยกรรม)

รูปแบบสถาปัตยกรรมที่ปรากฏในสไลด์ Final Recap (หน้า 8):

| Architectural Style | องค์ประกอบและลักษณะการทำงาน |
|---|---|
| **Batch sequential & Pipe and filter** | ข้อมูลไหลผ่านแต่ละขั้น (filter) ต่อเนื่องกันเป็นทอดๆ ผ่านท่อ (pipe) ผลลัพธ์ขั้นหนึ่งเป็น input ของขั้นถัดไป |
| **Data-centered architecture** | มีศูนย์กลางข้อมูล (central repository/database) อยู่ตรงกลาง แล้ว component ต่างๆ เข้ามาอ่าน/เขียนข้อมูลที่ศูนย์กลางนี้ |
| **Layered architecture** | แบ่งระบบเป็นชั้นๆ (เช่น Presentation → Business → Data) แต่ละชั้นคุยกับชั้นที่อยู่ติดกัน |
| **Client-Server architecture** | แยกฝั่ง **Client** (ส่งคำขอ) กับ **Server** (ให้บริการและจัดการทรัพยากร) |
| **Microservice architecture** | แบ่งระบบเป็นบริการย่อยอิสระ (small independent services) แต่ละ service ทำงานเฉพาะด้านและสื่อสารกันผ่าน API |
| **Call and Return architecture** | โปรแกรมหลักเรียกใช้ฟังก์ชัน/โมดูลย่อยแบบลำดับชั้น แล้วส่งค่ากลับ (เป็นฐานของ **Structure Chart**) |

---

## 3. Flow Characteristics → Refining Program Architecture → Structure Chart

### 3.1 Flow Characteristics (2 แบบ)
1. **Transform Flow:** ข้อมูลไหลเข้ามาเป็นสายเดียว/ต่อเนื่อง → ผ่านการแปลงรูป (transform) → ไหลออกไปเป็นผลลัพธ์
2. **Transaction Flow:** มีจุดรับคำสั่ง/เหตุการณ์ (transaction center) แล้ว **แตกแขนง (dispatch)** ออกไปทำงานหลายเส้นทางตามประเภทคำสั่ง

### 3.2 จาก Analysis สู่ Physical Modules (Structure Chart)
1. **Functional Decomposition (Analysis):** แตกฟังก์ชันใหญ่เป็นฟังก์ชันย่อยแบบลำดับชั้น (เช่น *Postal System* → *1. Create Parcel* → *1.1 Log in, 1.2 Input parcel details, 1.3 Calculate weights...*)
2. **Refining Program Architecture → Physical Modules (Design):** จัดกลุ่มและยุบรวมโมดูลที่ใช้ซ้ำได้จริงในโค้ด เช่น `Login` ถูกเรียกใช้ร่วมกันจากหลายโมดูล และมีการส่งผ่านพารามิเตอร์/ค่า return จริงระหว่างโมดูล (เช่น `Create_Parcel()` เรียก `Fill_Parcel_Detail()`, `Create_Tracking_Number()`, `Calculate_Weight()`, `Update_Parcel_History()`)

```mermaid
flowchart TD
    PS["Postal System"] --> CP["Create Parcel"]
    PS --> UP["Update Parcel Info"]
    PS --> BP["Bank@Post"]
    CP --> FPD["Fill Parcel Detail"]
    CP --> CTN["Create Tracking Number"]
    CP --> CW["Calculate Weight"]
    CP --> UPH["Update Parcel History"]
    FPD -.->|"ใช้ร่วมกัน"| LOGIN["Login"]
    UP -.->|"ใช้ร่วมกัน"| LOGIN
    BP -.->|"ใช้ร่วมกัน"| LOGIN
```

---

## 4. Software Engineering Design Principles (หลักการออกแบบเชิงวิศวกรรม)

> 📌 **จำผังนี้ให้ขึ้นใจ:** Engineering Design Principles แบ่งเป็น **2 กลุ่มใหญ่ 7 หัวข้อย่อย** (สไลด์หน้า 13)

```mermaid
flowchart TD
    EDP["Engineering Design Principles"]
    EDP --> BP["Basic Principles (4 ข้อ)"]
    EDP --> CP["Constructive Principles (3 ข้อ)"]
    BP --> B1["Feasibility (ทำได้จริง)"]
    BP --> B2["Adequacy (เพียงพอต่อความต้องการ)"]
    BP --> B3["Changeability (แก้ไขเปลี่ยนแปลงง่าย)"]
    BP --> B4["Economy (คุ้มค่า/ประหยัด)"]
    CP --> C1["Modularity"]
    CP --> C2["Implementability"]
    CP --> C3["Aesthetic"]
```

---

## 5. เจาะลึก Constructive Principles ทั้ง 3 กลุ่ม

### 5.1 Software Modularity (4 ระดับ & 5 หลักการ)
**ลำดับชั้นของ Modularity (จากเล็กไปใหญ่):** `Modules` → `Objects` → `Components` → `Services`

**Modularity Principles 5 ข้อ:**
1. **Small modules:** แบ่งโมดูลให้ขนาดเล็กพอเหมาะ
2. **Information hiding:** ซ่อนรายละเอียดภายใน เปิดเผยเฉพาะส่วนที่จำเป็นผ่าน interface
3. **Least privilege:** ให้สิทธิ์เท่าที่จำเป็นในการทำงานเท่านั้น
4. **Coupling (การพึ่งพาระหว่างโมดูล):** ยิ่ง **Loose (ต่ำ)** ยิ่งดี
5. **Cohesion (ความสอดคล้องภายในโมดูล):** ยิ่ง **Strong / High (สูง)** ยิ่งดี

> ⭐ **กฎทองที่ออกสอบบ่อย:** ดีไซน์ที่ดีต้อง **High Cohesion (Strong)** และ **Low Coupling (Loose)**

### 5.2 Implementability Principles (3 ข้อ)
1. **Simplicity:** ดีไซน์ที่เรียบง่ายกว่า ย่อมดีกว่า
2. **Design with reuse:** ดีไซน์ที่นำสิ่งที่มีอยู่แล้ว (existing artifacts) กลับมาใช้ใหม่ได้ ย่อมดีกว่า
3. **Design for reuse:** ดีไซน์ที่สร้างชิ้นส่วนใหม่ให้คนอื่นนำไปใช้ซ้ำต่อได้ ย่อมดีกว่า

### 5.3 Aesthetic Principles (4 ข้อ) — *ระวังความหมายในเชิงวิศวกรรม!*
1. **Beauty:** ดีไซน์ที่เรียบง่าย ชัดเจน ปราศจากความซับซ้อนที่ไม่จำเป็น เลี่ยงโครงสร้างซ้ำซ้อน/ยุ่งเหยิง (**ไม่ใช่เรื่องความสวยงามของ UI!**)
2. **Symmetry:** ความสม่ำเสมอทั่วทั้งระบบ ส่วนประกอบที่คล้ายกันควรถูกออกแบบในทิศทางเดียวกัน
3. **Balance:** กระจายหน้าที่และความซับซ้อนให้สมดุลทั่วระบบ — **หลีกเลี่ยง "God classes"** (คลาสเดียวทำทุกอย่าง)
4. **Proportion:** ขนาดและสัดส่วนของโมดูลเหมาะสมกับหน้าที่ ไม่ใหญ่เกินไป (ซับซ้อน) และไม่เล็กเกินไป (แตกกระจายเกินเหตุ)
