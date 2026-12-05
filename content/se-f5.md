# Final · Part 1.5: Testing & Usability

> ⚡ **สรุป 10 วิ:** บทนี้ตรงกับสไลด์ Final Recap หน้า 36–54 ครอบคลุมโครงสร้างการทดสอบซอฟต์แวร์ทั้งหมด: **QA vs QC**, **Verification vs Validation (V-Model)**, **Fault → Error → Failure**, **Progression & Test Phases (Unit → Integration → System → Regression)**, **Black-box vs White-box**, **Test Report & Traceability Matrix**, และ **Usability (5 องค์ประกอบ + Methods + Performance Measurement)**

## 1. Quality Assurance (QA) vs Quality Control (QC)

| หัวข้อ | Quality Assurance (QA) | Quality Control (QC) |
|---|---|---|
| **ความหมาย** | กิจกรรมทั้งหมดที่ออกแบบมาเพื่อ **วัดและปรับปรุงคุณภาพทั้งในตัว Product และ Process** | กิจกรรมที่ออกแบบมาเพื่อ **ตรวจสอบคุณภาพของ Product และตรวจจับ Faults** |
| **จุดเน้น** | เน้น **กระบวนการ (Process)** + Product (ป้องกันปัญหา) | เน้น **ตัวผลิตภัณฑ์ (Product)** (ตรวจจับข้อผิดพลาด) |
| **สิ่งที่ต้องมีร่วมกัน** | ทั้ง QA และ QC ต่างต้องการ **Good process, Tools, และ Team** | |

---

## 2. Verification vs Validation (V&V) และ V-Model

| หัวข้อ | Verification | Validation |
|---|---|---|
| **คำถามจำสอบ** | **"Are we building the software right?"** (สร้างซอฟต์แวร์ได้ถูกต้องตามสเปกไหม?) | **"Are we building the right software?"** (สร้างซอฟต์แวร์ได้ตรงใจ/ตรงการใช้งานจริงของลูกค้าไหม?) |
| **ความหมาย** | ตรวจว่าผลลัพธ์ของ phase หนึ่งเป็นไปตาม requirements ที่กำหนดไว้ใน phase ก่อนหน้าหรือไม่ | ประเมินซอฟต์แวร์ในตอนท้ายของการพัฒนาว่าตรงตาม **intended usage** หรือไม่ |
| **ตำแหน่งบน V-Model** | เทียบข้ามฝั่งในแต่ละขั้น: Unit ↔ Coding, Integration ↔ Detailed Design, System ↔ High-Level Design | Acceptance Testing ↔ Requirements (และเทียบกับ Requirements ตลอดแนว) |

```mermaid
flowchart LR
    subgraph DEV["Development (ซ้าย)"]
        R["Requirements"] --> HLD["High-Level Design"] --> DD["Detailed Design"] --> COD["Coding"]
    end
    subgraph TEST["Testing (ขวา)"]
        UT["Unit"] --> IT["Integration"] --> ST["System"] --> AT["Acceptance"]
    end
    AT -.->|"Validation"| R
    ST -->|"Verification"| HLD
    IT -->|"Verification"| DD
    UT -->|"Verification"| COD
```

---

## 3. Software Faults, Errors & Failures

```mermaid
flowchart LR
    F["Software Fault<br/>(Static defect ในโค้ด)"] -->|"ถูก execute"| E["Software Error<br/>(สถานะภายในผิดพลาด)"]
    E -->|"ส่งผลออกภายนอก"| FAIL["Software Failure<br/>(พฤติกรรมภายนอกผิดจากที่คาดหวัง)"]
```

- **Software Fault:** ข้อบกพร่องที่อยู่นิ่งๆ ในโค้ด (A static defect in the software)
- **Software Error:** สถานะภายในที่ไม่ถูกต้อง อันเป็นผลมาจาก fault (An incorrect internal state)
- **Software Failure:** พฤติกรรมภายนอกที่ไม่ถูกต้องเมื่อเทียบกับ requirements (External, incorrect behavior)
- 📌 **หมายเหตุในสไลด์:** *"Faults in software are equivalent to design mistakes in hardware. Software does not degrade."* (ซอฟต์แวร์ไม่เสื่อมสภาพตามเวลาเหมือนฮาร์ดแวร์)

---

## 4. Progression of Testing, Test Phases & Regression Testing

### 4.1 ระดับการทดสอบ (Progression & Test Phases)
`Unit Test` → `Functional Test` → `Component Test` → `System / Regression Test`

| Phase | ทดสอบอะไร | ลักษณะเด่น (ความเร็ว / ต้นทุน / ความถี่) |
|---|---|---|
| **Unit testing** | หน่วยย่อยที่สุดของ source code ที่ทดสอบได้ | **เล็กที่สุด, รันเร็วที่สุด, ต้นทุนต่ำสุด, ทำบ่อยที่สุด** |
| **Integration testing** | กลุ่มของโมดูลที่นำมารวมกัน | ทดสอบการทำงานร่วมกัน, **ต้นทุนปานกลาง, รันบ่อยน้อยกว่า unit** |
| **System testing** | ระบบสมบูรณ์ทั้งระบบ (เทียบกับ requirements) | **ทดสอบเต็มระบบ, ต้นทุนสูงสุด, รันไม่บ่อย** |

### 4.2 Black-box vs White-box Testing
- **Black-box Testing (Behavioral / Functional):** เน้น functional requirements ทดสอบที่ software interface เพื่อหา *missing functions, interface errors, data structure/DB access errors, behavior/performance errors, initialization/termination errors* → เทคนิคหลัก: **ECP** และ **BVA**
- **White-box Testing (Glass-box / Structural):** ตรวจโครงสร้างควบคุมภายใน (control structure, logical paths) เพื่อทดสอบทุก independent path อย่างน้อย 1 ครั้ง, ตรวจ true/false ของ decision, ตรวจขอบเขต loop, และตรวจ internal data structure → เทคนิคหลัก: **Path Analysis**

### 4.3 Regression Testing (การทดสอบซ้ำหลังแก้ไข)
- **ความหมาย:** ทดสอบเพื่อให้แน่ใจว่าการแก้โค้ดล่าสุด **ไม่ได้สร้างบั๊กใหม่** หรือทำให้ฟังก์ชันเดิมที่เคยใช้ได้พังลง
- **When to Use Regression Testing? (4 สถานการณ์ในสไลด์หน้า 48):**
  1. **After Bug Fixes** (หลังแก้บั๊ก)
  2. **After New Features or Enhancement** (หลังเพิ่มฟีเจอร์หรือปรับปรุงระบบ)
  3. **After Performance Improvements** (หลังปรับจูนประสิทธิภาพ)
  4. **During Routine Maintenance** (ระหว่างบำรุงรักษาตามรอบ)

---

## 5. Test Report & Traceability Record (RTM)

- **Test Report:** ตารางสรุปผลการรันเทสต์ในรอบนั้นๆ (เช่น Passed, Failed, Pending, In Progress, Blocked, % TCs Executed, % TCs Passed, Priority)
- **Requirements Traceability Matrix (RTM):** ตารางเชื่อมโยงความสัมพันธ์แบบย้อนกลับได้ระหว่าง **BRD (Business Requirement ID)** ↔ **FSD (Functional Requirement ID)** ↔ **Test Case ID (TC#...)** เพื่อยืนยันว่าทุก requirement มี test case รองรับครบ

---

## 6. Usability in Software & Usability Testing

### 6.1 องค์ประกอบของ Usability 5 ด้าน (สไลด์หน้า 51)
1. **Learnability:** ผู้ใช้เรียนรู้และทำงานสำเร็จได้ง่ายแค่ไหน
2. **Efficiency:** เมื่อเรียนรู้แล้ว ทำงานได้เร็วแค่ไหน
3. **Memorability:** เมื่อไม่ได้ใช้นานๆ กลับมาใช้ใหม่แล้วจำได้ง่ายแค่ไหน
4. **Errors:** ผู้ใช้ทำผิดพลาดมากน้อยแค่ไหน
5. **Satisfaction:** ผู้ใช้พึงพอใจและรู้สึกดีในการใช้งานดีไซน์นี้แค่ไหน

### 6.2 Usability Testing & Common Methods (3 วิธี)
- ประเมินผลิตภัณฑ์โดยให้ **future users (ผู้ใช้จริงในอนาคต)** มาทดลองใช้ (มี Participant, Task Sheets, Facilitator, External Monitor)
- **Common Methods (3 วิธี):**
  1. **Task-Based Testing:** ให้ผู้ใช้ทำภารกิจที่กำหนด แล้วผู้สังเกตการณ์จดจุดที่ติดขัด (pain points)
  2. **A/B Testing:** เทียบ UI 2 แบบ (A vs B) เพื่อดูว่าแบบไหนทำผลงานได้ดีกว่า
  3. **Surveys and Questionnaires:** เก็บความเห็นเรื่องความพึงพอใจและความง่ายในการใช้งาน

### 6.3 Performance Measurement (ข้อมูลเชิงปริมาณ Quantitative Data)
ตัวอย่างตัวชี้วัดในสไลด์หน้า 54:
- เวลาที่ใช้ในการทำ task ให้เสร็จ
- จำนวน task ที่ทำเสร็จภายในเวลาที่จำกัด
- อัตราส่วนระหว่างการทำงานสำเร็จกับข้อผิดพลาด (success : error ratio)
- เวลาที่ใช้ในการแก้ไข/ฟื้นตัวจาก error
- จำนวน user errors
- จำนวนคำสั่งหรือฟีเจอร์ที่ไม่เคยถูกผู้ใช้เรียกใช้เลย
- ความถี่และเวลาที่ใช้ในการเปิดดูคู่มือ (manuals / help system)
