# Final · Part 1.6: Agentic Software Engineering (ASE)

> ⚡ **สรุป 10 วิ:** บทนี้ตรงกับสไลด์ Final Recap หน้า 55–57 เปรียบเทียบ **Traditional AI-assisted Coding vs Agentic Development**, เจาะ **4 องค์ประกอบของ AI Coding Agent (Tools, Skills, Connectors, Memory)** และวงจร **Agentic SDLC (Spec → Generate → Verify → Refine)**

## 1. Traditional AI-assisted Coding vs Agentic Development

```mermaid
flowchart LR
    subgraph T["Traditional AI-assisted Coding (3 ขั้น)"]
        T1["Developer makes decisions"] --> T2["AI suggests code"] --> T3["Developer accepts/rejects"]
    end
    subgraph A["Agentic Development (4 ขั้น)"]
        A1["Developer specifies the task"] --> A2["AI agent plans and implements"] --> A3["Agent runs tests and iterates"] --> A4["Developer reviews and verifies"]
    end
```

| ประเด็น | Traditional AI-assisted Coding | Agentic Development (ASE) |
|---|---|---|
| **บทบาทนักพัฒนา** | ตัดสินใจเองทุกอย่าง และเป็นคนกด accept/reject โค้ดที่ AI แนะนำ | **กำหนดสเปกงาน (specifies the task)** และเป็นผู้ **review & verify** ผลลัพธ์สุดท้าย |
| **บทบาทของ AI** | แค่ **แนะนำโค้ด (suggests code)** (เช่น autocomplete / chat snippet) | **วางแผน, ลงมือเขียนโค้ด, รันเทสต์ และวนแก้เอง (iterates)** จนกว่าจะผ่าน |

---

## 2. AI Coding Agent และ 4 องค์ประกอบหลัก

สไลด์หน้า 56 แยกองค์ประกอบของ AI Coding Agent ออกเป็น **4 ส่วน** ที่ต้องจำคำนิยามให้แม่น:

| องค์ประกอบ | คำนิยาม (Definition) | ตัวอย่างให้เห็นภาพ |
|---|---|---|
| **1. Tools** | การทำงานพื้นฐาน (**primitive actions**) ที่ agent เรียกใช้ได้ โดยมี input และ output ที่กำหนดชัดเจน | `read_file`, `write_file`, `run_command` |
| **2. Skills** | ความสามารถที่นำกลับมาใช้ซ้ำได้ (**reusable capabilities**) ซึ่งประกอบขึ้นจากการเรียกใช้หลายๆ tool ต่อเนื่องกัน | Skill สำหรับตรวจโค้ด, Skill สำหรับ deploy หรือเขียนสรุป |
| **3. Connectors** | ตัวเชื่อมต่อ (**integrations**) ที่ทำให้ agent เข้าถึงระบบภายนอกที่อยู่นอกเหนือ file system ได้ | ฐานข้อมูล (Databases), APIs, GitHub, Google Drive |
| **4. Memory** | ข้อมูลที่คงอยู่ต่อเนื่องข้ามขั้นตอน ข้าม session และข้าม agent (**persists across steps, sessions, and agents**) | บริบทโปรเจกต์, กฎที่จำไว้, ประวัติการตัดสินใจ |

---

## 3. Agentic SDLC (4 กระบวนการวนซ้ำ)

ต่างจาก Traditional SDLC ที่เดินหน้าเป็นลำดับขั้นยาวๆ **Agentic SDLC** เป็นวงจรวนซ้ำ (**iterative**) ที่ประกอบด้วย **4 กระบวนการ**:

```mermaid
flowchart LR
    S["1. Spec<br/>(กำหนดสเปก/เงื่อนไข)"] --> G["2. Generate<br/>(Agent สร้างแผนและโค้ด)"]
    G --> V["3. Verify<br/>(รันเทสต์และตรวจสอบ)"]
    V --> R["4. Refine<br/>(ปรับปรุงแก้ไขจุดที่ยังไม่ผ่าน)"]
    R --> S
```

1. **Spec:** กำหนดเป้าหมาย ข้อจำกัด และเกณฑ์การยอมรับให้ชัดเจน
2. **Generate:** ให้ AI agent วางแผนและสร้างโค้ด/ชิ้นงาน
3. **Verify:** ตรวจสอบผลลัพธ์ด้วยการรัน test suite, linter, หรือการตรวจโค้ด
4. **Refine:** นำผลจาก Verify มาปรับปรุงสเปกหรือให้ agent แก้ไขซ้ำจนกว่าจะได้คุณภาพที่ต้องการ

> 📌 **ทบทวนเพิ่ม:** สามารถอ่านเรื่อง *Practices vs Failure Modes* (เช่น Spec-first vs Prompt-and-pray) เพิ่มเติมได้ในบท [L14 Agentic Software Engineering](#se-14)
