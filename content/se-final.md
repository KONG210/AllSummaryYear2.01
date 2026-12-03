# แนวข้อสอบ Final · ITDS261 Software Engineering

> 🎯 **ลิงก์ทบทวน:** [สรุปก่อนสอบ](#se-final-quick) · [L9 Design](#se-09) · [L10 Code Review](#se-10) · [L11 VCS](#se-11) · [L12 Testing](#se-12) · [L13 Unit/Sys Test](#se-13) · [L14 Agentic SE](#se-14)

## ภาพรวมข้อสอบ Final (40%)

**กติกาห้องสอบ**
- อนุญาตให้นำ **กระดาษ A4 หนึ่งแผ่น** เข้าห้องสอบ (ต้องเขียนชื่อและรหัสนักศึกษาลงบนกระดาษ A4 และส่งคืนก่อนออกจากห้องสอบ)
- เตรียมอุปกรณ์เครื่องเขียนสำหรับทำ **Part 2** ให้พร้อม (ไม่มีให้ยืมในห้องสอบ)

| ส่วน | คะแนน | หัวข้อที่ออกสอบ |
|---|---|---|
| **Part 1** | **15 คะแนน** | User Interface Design · Design Architecture & Methodology · Implementation & Code Review · Version Control System · Testing · **Agentic SE (L14)** |
| **Part 2** | **25 คะแนน** | **Detailed DFD** · **ECP & BVA** · **Path Analysis** |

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
