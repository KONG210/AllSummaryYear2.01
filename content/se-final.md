# แนวข้อสอบ Final · ITDS261 Software Engineering

> 🎯 **บทแยกเตรียมสอบ Final (แนะนำ):**
> - **Part 1 ทฤษฎี (15 คะแนน — มองเห็นองค์ประกอบ):** [1.1 UI Design](#se-f1) · [1.2 Design & Architecture](#se-f2) · [1.3 Implementation & Code Review](#se-f3) · [1.4 VCS](#se-f4) · [1.5 Testing & Usability](#se-f5) · [1.6 Agentic SE](#se-f6)
> - **Part 2 ข้อเขียน (25 คะแนน — ขั้นตอน + รูปประกอบ):** [2.1 Detailed DFD](#se-f7) · [2.2 ECP & BVA](#se-f8) · [2.3 Path Analysis](#se-f9)
> - **บทเลกเชอร์เต็ม:** [L9 Design](#se-09) · [L10 Code Review](#se-10) · [L11 VCS](#se-11) · [L12 Testing](#se-12) · [L13 Unit/Sys Test](#se-13) · [L14 Agentic SE](#se-14)

> ⚡ **สรุป 10 วิ:** สอบ Final เก็บ **40%** (เข้าห้องสอบพร้อม **A4 1 แผ่น**) แบ่งเป็น **Part 1 (15 คะแนน)** ทฤษฎี 6 หัวข้อ (UI Design, L9 Architecture, L10 Code Review/Fagan, L11 VCS, L12–L13 Testing, L14 Agentic SE) และ **Part 2 (25 คะแนน — ตัวชี้วัดเกรด!)** ลงมือวาดและคำนวณ 3 เรื่องใหญ่: **Detailed DFD (Level 0 → Level 1 + Balancing/Error)** · **Black-box ECP & 7-Point BVA** · **White-box Path Analysis (`#Decision + 1` + Path–Edge Matrix)**

## ภาพรวมข้อสอบ Final (40%)

**กติกาห้องสอบ**
- อนุญาตให้นำ **กระดาษ A4 หนึ่งแผ่น** เข้าห้องสอบ (ต้องเขียนชื่อและรหัสนักศึกษาลงบนกระดาษ A4 และส่งคืนก่อนออกจากห้องสอบ)
- เตรียมอุปกรณ์เครื่องเขียนสำหรับทำ **Part 2** ให้พร้อม (ไม่มีให้ยืมในห้องสอบ)

| ส่วน | คะแนน | หัวข้อที่ออกสอบ |
|---|---|---|
| **Part 1** | **15 คะแนน** | User Interface Design · Design Architecture & Methodology · Implementation & Code Review · Version Control System · Testing · **Agentic SE (L14)** |
| **Part 2** | **25 คะแนน** | **Detailed DFD** · **ECP & BVA** · **Path Analysis** |

```mermaid
flowchart TD
    EXAM["ITDS261 Final Exam (40%) - 1 A4 Cheat Sheet"]
    EXAM --> P1["Part 1: Theory and Concepts (15 pts)"]
    EXAM --> P2["Part 2: Diagrams and Calculations (25 pts)"]

    P1 --> T1["UI Design: 3 Golden Rules, Lo-Fi vs Hi-Fi"]
    P1 --> T2["Architecture and Design (L9): 7 Styles, Cohesion/Coupling"]
    P1 --> T3["Implementation and Review (L10): Smells, Fagan 6 Steps"]
    P1 --> T4["VCS (L11): Git Model, Branching"]
    P1 --> T5["Testing (L12-L13): QA/QC, V/V, Fault-Error-Failure"]
    P1 --> T6["Agentic SE (L14): LLM vs Agent, SDLC, Failure Modes"]

    P2 --> W1["Detailed DFD: Level 0 to Level 1, Balancing, Error Spotting"]
    P2 --> W2["Black-box Testing: ECP Classes and 7-Point BVA"]
    P2 --> W3["White-box Testing: CFG, #Decision + 1, Independent Paths"]
```

---

## Part 1 (15 คะแนน) — ทบทวนหัวข้อหลักจาก Final Guide

### 1. User Interface Design (UI Design)
**Golden Rules for Interface Design (Theo Mandel 3 ข้อ):**
1. **Place the user in control** (ให้ผู้ใช้เป็นคนควบคุม)
2. **Reduce the user's memory load** (ลดภาระความจำของผู้ใช้)
3. **Make the interface consistent** (ทำให้ interface สม่ำเสมอ)

**UI Design Prototype 2 แบบ:**
- **Low-fidelity:** เรียบง่าย หยาบ เน้นโครงสร้างและฟังก์ชันพื้นฐาน ตัดรายละเอียดความสวยงามออก → เหมาะกับ feedback ช่วงแรก / brainstorming (เช่น Paper prototypes, click-through prototypes)
- **High-fidelity:** ละเอียด สมจริง มี UI elements, content, interaction (รวม animation/transition) → เหมาะกับ user testing และสาธิต/ยืนยันดีไซน์ก่อนพัฒนาจริง (เช่น Digital code-free prototypes, coded prototypes)

### 2. Design Architecture & Methodology ([อ่านเต็ม L9](#se-09))
- **Architectural (high-level) design** vs **Detailed design** (มาจาก requirements & architecture)
- **7 Architectural Styles:** Pipes & Filters · Layered · Client-Server · Database Centric · Three-Tier · MVC · Microservices
- **Flow Characteristics:** Transform flow vs Transaction flow → แปลงเป็น **Structure Chart**
- **Engineering Design Principles:**
  - *Basic:* Feasibility, Adequacy, Changeability, Economy
  - *Constructive:* Modularity (Small modules, Information hiding, Least privilege, **High Cohesion / Loose Coupling**), Implementability (Simplicity, Design *with* reuse, Design *for* reuse), Aesthetic (**Beauty** = เรียบง่ายไม่ซับซ้อน ไม่ใช่แค่ UI สวย, **Symmetry**, **Balance** = เลี่ยง God classes, **Proportion** = ขนาดโมดูลพอดี)

### 3. Implementation & Code Review ([อ่านเต็ม L10](#se-10))
- **Good Implementations:** Readability, Maintainability, Performance, Traceability, Correctness, Completeness
- **Best Practices for Code Comments (9 กฎ):** ไม่ซ้ำโค้ด, ไม่อ้าง comment กลบโค้ดอ่านยาก, อธิบายโค้ดที่ผิดปกติ/unidiomatic, แปะลิงก์ต้นทาง/อ้างอิง, ใส่เมื่อแก้ bug / ทำยังไม่เสร็จ
- **Debugging 4 Phases:** Stabilization (reproduction) → Localization → Correction → Verification
- **Refactoring & Code Smells:** Duplicated code, Long method, Large class, Switch statement, Feature envy, Intimacy → Extract method/class, Move method, Substitute algorithm
- **Fagan Inspection 6 ขั้น:** Planning → Overview → Preparation → **Inspection (หา defect ห้ามเถียงหาวิธีแก้)** → Rework → Follow-up

### 4. Version Control System ([อ่านเต็ม L11](#se-11))
- **VCS Purposes:** (1) Restoring previous configurations, (2) Coordinating changes, (3) Identifying versions and components
- **Decentralized but Centralized** (Git model) & **When to branch:** New feature, New release, Experimenting, Fixing a bug

### 5. Testing ([อ่านเต็ม L12](#se-12) · [L13](#se-13))
- **QA vs QC:** QA = วัดและปรับปรุงคุณภาพทั้ง *process & product* · QC = ตรวจ product เพื่อ *หา faults*
- **Validation vs Verification:** Validation = *Are we building the right software?* (ตรงความต้องการผู้ใช้ไหม) · Verification = *Are we building the software right?* (ตรง spec ของ phase ก่อนหน้าไหม)
- **Fault → Error → Failure:** Static defect (Fault) → สถานะภายในผิดพลาด (Error) → พฤติกรรมภายนอกผิดพลาด (Failure) · *ซอฟต์แวร์ไม่เสื่อมสภาพ (does not degrade)*
- **Test phases:** Unit → Integration → System → Regression (รันหลังแก้ bug, เพิ่ม feature, ปรับ performance, maintenance)
- **Usability Testing:** Task-Based Testing, A/B Testing, Surveys/Questionnaires + Performance Measurement (เวลาทำเสร็จ, อัตราสำเร็จ/error, จำนวน error ฯลฯ)

### 6. Agentic SE ([อ่านเต็ม L14](#se-14))
- **LLM ≠ Agent**, องค์ประกอบ 4 ส่วน (Tools, Skills, Connectors, Memory)
- **Agentic SDLC:** Spec → Generate → Verify → Refine
- **Practices vs Failure Modes:** Spec-first vs Prompt-and-pray · Verification-driven vs Confidence by plausibility · Context File Discipline vs Context starvation · Incremental Delegation vs Overlong sessions · Commit Granularity vs Ownership Transfer

---

## Part 2 (25 คะแนน) — ฝึกเขียนโจทย์คำนวณและวาดแผนภาพ

> ⭐ เตรียมฝึกทำจากหน้า Lab Q2 ของเราได้เลย: [DFD Understanding](#sel-q2a) · [DFD Error Detection](#sel-q2b) · [Unit Test (ECP, BVA, Path Analysis)](#sel-q2d)

1. **Detailed DFD:** แยก External Entity, Process, Data Store, Data Flow ให้ถูกระดับ ตรวจ **Black hole / Miracle / Gray hole / Balancing** ระหว่าง Level 0 กับ Level 1
2. **ECP & BVA:**
   - **Equivalence Class Partitioning (ECP):** แบ่งช่วง input ที่พฤติกรรมเหมือนกันออกเป็น valid / invalid classes แล้วเลือกตัวแทน
   - **Boundary Value Analysis (BVA):** ทดสอบที่ขอบ (`min-1, min, min+1, nom, max-1, max, max+1`)
3. **Path Analysis (White-box):**
   - สูตรจำนวน Independent Paths = **#Decision nodes + 1** (หรือ Cyclomatic Complexity $V(G)$)
   - เขียนรายการ paths ทั้งหมด แล้วเลือก **Linearly Independent Set of Paths** (แต่ละ path ต้องมี edge ใหม่อย่างน้อย 1 เส้นที่ยังไม่เคยเดินใน path ก่อนหน้า)

---

### 🧮 ตัวอย่างที่ 1: Detailed DFD (Level 0 → Level 1 + ตรวจ Balancing และจับผิด Error)

#### แผนภาพเปรียบเทียบ Balancing: DFD Level 0 → Level 1 (ระบบลงทะเบียนเรียน)

```mermaid
flowchart LR
    subgraph L0["Level 0: Context Diagram"]
        E1_0["External: Student"]
        P0(["0: Course Registration System"])
        E2_0["External: Finance"]
        E1_0 -->|"Registration Request"| P0
        P0 -->|"Enrollment Receipt"| E1_0
        P0 -->|"Tuition Invoice"| E2_0
        E2_0 -->|"Payment Confirmation"| P0
    end

    subgraph L1["Level 1: Decomposed DFD (Balanced)"]
        E1_1["External: Student"]
        E2_1["External: Finance"]
        P1(["1.0 Validate and Check Seat"])
        P2(["2.0 Process Billing"])
        P3(["3.0 Confirm Enrollment"])
        D1[("D1: Course Catalog")]
        D2[("D2: Enrollment DB")]

        E1_1 -->|"Registration Request"| P1
        D1 -->|"Course and Seat Info"| P1
        P1 -->|"Validated Course List"| P2
        P2 -->|"Tuition Invoice"| E2_1
        E2_1 -->|"Payment Confirmation"| P2
        P2 -->|"Paid Enrollment Data"| P3
        P3 -->|"New Enrollment Record"| D2
        P3 -->|"Updated Seat Count"| D1
        P3 -->|"Enrollment Receipt"| E1_1
    end
```

> 🧮 **โจทย์:** จากแผนภาพ DFD Level 0 ของระบบลงทะเบียนเรียน (`0: Course Registration System`) จงแตกเป็น DFD Level 1 ที่มี Process `1.0`, `2.0`, `3.0` และ Data Store `D1`, `D2` แล้วแสดงวิธีตรวจ **Balancing** ระหว่าง Level 0 กับ Level 1 พร้อมเช็กลิสต์จับผิด **Black Hole, Miracle, Gray Hole** และ **Illegal Direct Flows**

<details>
<summary>คลิกดูวิธีทำทีละขั้น</summary>

**ขั้นที่ 1: แยกองค์ประกอบให้ถูกสัญลักษณ์**
- **External Entities (สี่เหลี่ยม):** `Student`, `Finance` (อยู่นอกระบบ เป็นต้นทาง/ปลายทางของข้อมูล)
- **Processes (มุมมน/วงกลม + เลขลำดับ):** `1.0 Validate and Check Seat`, `2.0 Process Billing`, `3.0 Confirm Enrollment`
- **Data Stores (ทรงกระบอก/เส้นขนาน + รหัส `D#`):** `D1: Course Catalog`, `D2: Enrollment DB` (โผล่ครั้งแรกที่ Level 1 ไม่ต้องใส่ใน Level 0)
- **Data Flows (ลูกศรมีชื่อนาม/กลุ่มคำ):** เช่น `Registration Request`, `Tuition Invoice`, `Payment Confirmation`, `Enrollment Receipt`

**ขั้นที่ 2: ตรวจ Balancing (Inputs และ Outputs ภายนอกต้องตรงกับ Level 0 เป๊ะ!)**

| ขอบเขตภายนอก | Level 0 (Parent `0`) | Level 1 (Child `1.0–3.0`) | ผลการตรวจ |
|---|---|---|---|
| Input #1 | `Student` → `Registration Request` → `0` | `Student` → `Registration Request` → `1.0` | ✅ Balanced |
| Input #2 | `Finance` → `Payment Confirmation` → `0` | `Finance` → `Payment Confirmation` → `2.0` | ✅ Balanced |
| Output #1 | `0` → `Tuition Invoice` → `Finance` | `2.0` → `Tuition Invoice` → `Finance` | ✅ Balanced |
| Output #2 | `0` → `Enrollment Receipt` → `Student` | `3.0` → `Enrollment Receipt` → `Student` | ✅ Balanced |

- เส้นเชื่อมระหว่าง Process (`Validated Course List`, `Paid Enrollment Data`) และเส้นอ่าน/เขียน Data Store (`D1`, `D2`) เป็นรายละเอียดภายในของ Level 1 จึงไม่ถือว่าผิด Balancing

**ขั้นที่ 3: ตรวจ Process Health (กัน Black Hole / Miracle / Gray Hole)**
- `1.0`: เข้า (`Registration Request`, `Course and Seat Info`) → ออก (`Validated Course List`) ✅
- `2.0`: เข้า (`Validated Course List`, `Payment Confirmation`) → ออก (`Tuition Invoice`, `Paid Enrollment Data`) ✅
- `3.0`: เข้า (`Paid Enrollment Data`) → ออก (`New Enrollment Record`, `Updated Seat Count`, `Enrollment Receipt`) ✅

**ขั้นที่ 4: ตารางสรุปการจับผิด DFD Error ในห้องสอบ**

| ชนิด Error | ลักษณะที่เจอในแผนภาพผิด | ตัวอย่างที่ต้องจับให้ได้ |
|---|---|---|
| **Black Hole** | Process มีแต่ Input ไม่มี Output ออกเลย | `3.0` รับ `Paid Enrollment Data` แล้วจบเงียบ ๆ ไม่เขียน DB และไม่ออกใบเสร็จ |
| **Miracle** | Process มีแต่ Output ไม่มี Input เข้าเลย | `2.0` ผลิต `Tuition Invoice` ออกมาโดยไม่มีเส้น Input เข้า |
| **Gray Hole** | มีทั้ง Input และ Output แต่ Input ไม่พอสร้าง Output | `2.0` รับแค่ `Student ID` ไม่มีข้อมูลรายวิชา/ค่าหน่วยกิต แต่คำนวณ `Tuition Invoice` ได้ |
| **Balancing Error** | เส้นเชื่อม External Entity ของ Level 0 กับ Level 1 ไม่ตรงกัน | Level 0 มี `Payment Confirmation` แต่ Level 1 ลืมวาด หรือ Level 1 เพิ่ม External Entity ใหม่ที่ไม่มีใน Level 0 |
| **Illegal: External ↔ External** | External Entity ส่งข้อมูลหากันตรง ๆ ไม่ผ่าน Process | ❌ `Student` → `Finance` โดยตรง |
| **Illegal: External ↔ Data Store** | External Entity อ่านหรือเขียน Data Store โดยตรง | ❌ `Student` → `D2: Enrollment DB` โดยตรง |
| **Illegal: Data Store ↔ Data Store** | Data Store ส่งข้อมูลข้ามคลังกันโดยตรงไม่ผ่าน Process | ❌ `D1: Course Catalog` → `D2: Enrollment DB` โดยตรง |

</details>

---

### 🧮 ตัวอย่างที่ 2: Black-box Testing — ECP & 7-Point BVA

> 🧮 **โจทย์:** ระบบรับสมัครงาน `checkApplicantAge(age)` กำหนดให้อายุผู้สมัครเป็นจำนวนเต็มในช่วง **`18` ถึง `60` ปี** (`18 ≤ age ≤ 60`) จึงจะคืนค่า `"Eligible"` หากอยู่นอกช่วงให้คืนค่า `"Error: Invalid Age"` — จงออกแบบ Test Cases ด้วย **ECP** และ **BVA ครบทั้ง 7 ค่าขอบเขต (`min-1, min, min+1, nom, max-1, max, max+1`)** พร้อมระบุ Expected Output

<details>
<summary>คลิกดูวิธีทำทีละขั้น</summary>

**ขั้นที่ 1: Equivalence Class Partitioning (ECP)**
แบ่งช่วงอายุ (จำนวนเต็ม) ออกเป็น 1 Valid Class และ 2 Invalid Classes แล้วเลือกตัวแทน 1 ค่าต่อคลาส:

| Class ID | ประเภท | เงื่อนไขของ Class | ค่าตัวแทน (Representative) | Expected Output |
|---|---|---|---|---|
| `EC1` | Invalid (ต่ำกว่าเกณฑ์) | `age < 18` | `10` | `Error: Invalid Age` |
| `EC2` | Valid (อยู่ในเกณฑ์) | `18 ≤ age ≤ 60` | `39` | `Eligible` |
| `EC3` | Invalid (สูงกว่าเกณฑ์) | `age > 60` | `75` | `Error: Invalid Age` |

*(กรณีโจทย์ถาม Invalid Input เพิ่มเติม: เช่น อายุติดลบหรือค่าที่ไม่ใช่ตัวเลข `"twenty"` → `Error: Invalid Age`)*

**ขั้นที่ 2: Boundary Value Analysis (BVA — 7 ค่าขอบเขตมาตรฐาน)**
กำหนด `min = 18`, `max = 60`, และ `nom = (18 + 60) / 2 = 39`:

| ลำดับ | ตำแหน่งขอบเขต | สูตรคำนวณ | Test Input | Class | Expected Output |
|---|---|---|---|---|---|
| 1 | `min - 1` | `18 - 1` | `17` | Invalid (`EC1`) | `Error: Invalid Age` |
| 2 | `min` | `18` | `18` | Valid (`EC2`) | `Eligible` |
| 3 | `min + 1` | `18 + 1` | `19` | Valid (`EC2`) | `Eligible` |
| 4 | `nom` | `(18 + 60) / 2` | `39` | Valid (`EC2`) | `Eligible` |
| 5 | `max - 1` | `60 - 1` | `59` | Valid (`EC2`) | `Eligible` |
| 6 | `max` | `60` | `60` | Valid (`EC2`) | `Eligible` |
| 7 | `max + 1` | `60 + 1` | `61` | Invalid (`EC3`) | `Error: Invalid Age` |

**ตรวจคำตอบ:** ได้ชุด Test Cases 7 ค่าครบถ้วนคือ **`17, 18, 19, 39, 59, 60, 61`** ครอบคลุมทั้งขอบล่าง (`17, 18, 19`), ค่ากลาง (`39`), และขอบบน (`59, 60, 61`) พร้อม Expected Output ชัดเจนทุกเคส ✅ *(หากโจทย์ขอแบบ Reduced BVA จะใช้ 4 ค่าคือ `17, 18, 60, 61`)*

</details>

---

### 🧮 ตัวอย่างที่ 3: White-box Path Analysis (CFG + `#Decision + 1` + Path–Edge Matrix)

```mermaid
flowchart TD
    S1["S1: total = amount"] -->|"1"| C1{"C1: isMember?"}
    C1 -->|"2: True"| S2["S2: total = total × 0.9"]
    C1 -->|"3: False"| C2{"C2: isExpress?"}
    S2 -->|"4"| C2
    C2 -->|"5: True"| S3["S3: total = total + 50"]
    C2 -->|"6: False"| C3{"C3: total ≥ 500?"}
    S3 -->|"7"| C3
    C3 -->|"9: True"| S4["S4: Free Gift"]
    C3 -->|"8: False"| S5["S5: Standard"]
```

> 🧮 **โจทย์:** จาก Control Flow Graph (CFG) ด้านบนที่มีหมายเลข Edge `1` ถึง `9` จง:
> (1) นับจำนวน Decision Nodes เพื่อหาจำนวน Independent Paths (`#Decision + 1`)
> (2) ไล่รายการ Logical Paths ที่เป็นไปได้ทั้งหมดพร้อมหมายเลข Edge
> (3) สร้างตาราง **Path–Edge Matrix** เพื่อเลือก **Linearly Independent Set of Paths** (ทุก path ใหม่ต้องมีอย่างน้อย 1 edge ที่ไม่เคยเดินมาก่อน)

<details>
<summary>คลิกดูวิธีทำทีละขั้น</summary>

**ขั้นที่ 1: นับ Decision Nodes และคำนวณจำนวน Independent Paths**
- Decision Nodes (โหนดสี่เหลี่ยมข้าวหลามตัดที่มี 2 ทางออก True/False): `C1`, `C2`, `C3` → **จำนวน = 3 โหนด**
- สูตร Cyclomatic Complexity: `#Independent Paths = #Decision + 1 = 3 + 1 = 4` paths
- จำนวน Logical Paths ทั้งหมดที่เป็นไปได้ = `2³ = 8` paths

**ขั้นที่ 2: ไล่รายการ Logical Paths ทั้ง 8 เส้นพร้อมหมายเลข Edge**

| Path | ลำดับโหนด | หมายเลข Edge ที่เดินผ่าน | ตัวอย่าง Test Data (`amount, isMember, isExpress`) |
|---|---|---|---|
| `path1` | `S1-C1-S2-C2-C3-S4` | `(1, 2, 4, 6, 9)` | `(1000, True, False)` → `900` (Free Gift) |
| `path2` | `S1-C1-S2-C2-C3-S5` | `(1, 2, 4, 6, 8)` | `(200, True, False)` → `180` (Standard) |
| `path3` | `S1-C1-S2-C2-S3-C3-S4` | `(1, 2, 4, 5, 7, 9)` | `(1000, True, True)` → `950` (Free Gift) |
| `path4` | `S1-C1-S2-C2-S3-C3-S5` | `(1, 2, 4, 5, 7, 8)` | `(200, True, True)` → `230` (Standard) |
| `path5` | `S1-C1-C2-C3-S4` | `(1, 3, 6, 9)` | `(600, False, False)` → `600` (Free Gift) |
| `path6` | `S1-C1-C2-C3-S5` | `(1, 3, 6, 8)` | `(200, False, False)` → `200` (Standard) |
| `path7` | `S1-C1-C2-S3-C3-S4` | `(1, 3, 5, 7, 9)` | `(600, False, True)` → `650` (Free Gift) |
| `path8` | `S1-C1-C2-S3-C3-S5` | `(1, 3, 5, 7, 8)` | `(200, False, True)` → `250` (Standard) |

**ขั้นที่ 3: สร้าง Path–Edge Matrix และเลือก Linearly Independent Set (4 Paths)**
เริ่มจากเลือก `path1` เป็นฐาน จากนั้นเลือก path ถัดไปที่ **เปิดตัวเลข Edge ใหม่อย่างน้อย 1 คอลัมน์** (ที่เป็น `0` ในทุกแถวก่อนหน้า):

| ลำดับ | Path ที่เลือก | e1 | e2 | e3 | e4 | e5 | e6 | e7 | e8 | e9 | Edge ใหม่ที่เปิดได้ |
|---|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|---|
| 1 | `path1` | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | `1, 2, 4, 6, 9` (ฐานเริ่มต้น) |
| 2 | `path2` | 1 | 1 | 0 | 1 | 0 | 1 | 0 | **1** | 0 | **`8`** |
| 3 | `path3` | 1 | 1 | 0 | 1 | **1** | 0 | **1** | 0 | 1 | **`5, 7`** |
| 4 | `path5` | 1 | 0 | **1** | 0 | 0 | 1 | 0 | 0 | 1 | **`3`** |

**ตรวจคำตอบก่อนส่งกระดาษสอบ:**
1. เลือกครบ **`4` paths** = `#Decision + 1` ✅
2. ทุกแถวที่เพิ่มเข้ามาเปิด Edge ใหม่อย่างน้อย 1 เส้น (`+8`, `+5, 7`, `+3`) ✅
3. เช็กแนวตั้งทุกคอลัมน์ `e1` ถึง `e9` มีเลข `1` อย่างน้อย 1 แถว (ครอบคลุมครบ 100% ของ Edge) ✅
4. **จุดพลาดยอดฮิต:** ถ้าเลือก `{path1, path2, path3, path4}` จะ **ผิด** ทันที เพราะ `path4` ใช้ Edge `(1, 2, 4, 5, 7, 8)` ซึ่งถูกใช้ไปหมดแล้วใน 3 เส้นแรก (ไม่มี Edge ใหม่ และข้าม `e3` ไปเลย — ในเชิงพีชคณิต `path4 = path2 + path3 - path1`)

</details>
