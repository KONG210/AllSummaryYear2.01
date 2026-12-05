# Final · Part 1.6: Agentic Software Engineering (วิศวกรรมซอฟต์แวร์แบบเอเจนต์ — ASE)

> ⚡ **สรุป 10 วิ:** บทนี้ตรงกับสไลด์ Final Recap (ทบทวนก่อนสอบปลายภาค) หน้า 55–57 เปรียบเทียบ **Traditional AI-assisted Coding (การเขียนโค้ดโดยมี AI ช่วยแบบดั้งเดิม) vs Agentic Development (การพัฒนาแบบเอเจนต์อัตโนมัติ)**, เจาะ **4 องค์ประกอบของ AI Coding Agent (Tools เครื่องมือ, Skills ทักษะ, Connectors ตัวเชื่อมต่อ, Memory หน่วยความจำ)**, วงจร **Agentic SDLC (Spec → Generate → Verify → Refine)**, และ **Practices (แนวปฏิบัติที่ดี) vs Failure Modes (รูปแบบความล้มเหลว)**

## 1. Traditional AI-assisted Coding (การเขียนโค้ดมี AI ช่วยแบบดั้งเดิม) vs Agentic Development (การพัฒนาแบบเอเจนต์)

```mermaid
flowchart LR
    subgraph T["Traditional AI-assisted Coding (3 ขั้น)"]
        T1["Developer makes decisions"] --> T2["AI suggests code"] --> T3["Developer accepts/rejects"]
    end
    subgraph A["Agentic Development (4 ขั้น)"]
        A1["Developer specifies the task"] --> A2["AI agent plans and implements"] --> A3["Agent runs tests and iterates"] --> A4["Developer reviews and verifies"]
    end
```

| ประเด็น | Traditional AI-assisted Coding (แบบดั้งเดิม) | Agentic Development / ASE (แบบเอเจนต์) |
|---|---|---|
| **บทบาทนักพัฒนา** | ตัดสินใจเองทุกอย่าง และเป็นคนกด **Accept/Reject (ยอมรับ/ปฏิเสธ)** โค้ดที่ AI แนะนำ | **กำหนดสเปกงาน (Specifies the task — ระบุเงื่อนไขและเป้าหมาย)** และเป็นผู้ **Review & Verify (ตรวจทานและยืนยันผลลัพธ์สุดท้าย)** |
| **บทบาทของ AI** | แค่ **แนะนำโค้ด (Suggests code)** (เช่น **Autocomplete — เติมโค้ดอัตโนมัติ** / แชตถาม-ตอบ) | **วางแผน, ลงมือเขียนโค้ด, รันเทสต์ และวนแก้เอง (Iterates — ทำซ้ำจนผ่าน)** |

---

## 2. AI Coding Agent (เอเจนต์ช่วยเขียนโค้ด) และ 4 องค์ประกอบหลัก

สไลด์หน้า 56 แยกองค์ประกอบของ **AI Coding Agent (เอเจนต์ช่วยเขียนโค้ด)** ออกเป็น **4 ส่วน** ที่ต้องจำคำนิยามให้แม่น:

| องค์ประกอบ | คำนิยาม (Definition) | ตัวอย่างให้เห็นภาพ |
|---|---|---|
| **1. Tools (เครื่องมือ)** | การทำงานพื้นฐาน (**Primitive actions — คำสั่งพื้นฐานระดับเดี่ยว**) ที่ agent เรียกใช้ได้ โดยมี **Input (ข้อมูลเข้า)** และ **Output (ผลลัพธ์)** ที่กำหนดชัดเจน | `read_file`, `write_file`, `run_command` |
| **2. Skills (ทักษะ)** | ความสามารถที่นำกลับมาใช้ซ้ำได้ (**Reusable capabilities — ความสามารถสำเร็จรูปที่ใช้ซ้ำได้**) ซึ่งประกอบขึ้นจากการเรียกใช้หลายๆ tool ต่อเนื่องกัน | Skill สำหรับตรวจโค้ด, Skill สำหรับ **Deploy (นำขึ้นระบบจริง)** หรือเขียนสรุป |
| **3. Connectors (ตัวเชื่อมต่อ)** | ตัวเชื่อมต่อ (**Integrations — การเชื่อมต่อระบบภายนอก**) ที่ทำให้ agent เข้าถึงระบบภายนอกที่อยู่นอกเหนือ **File system (ระบบไฟล์ในเครื่อง)** ได้ | ฐานข้อมูล (**Databases**), **APIs (ส่วนติดต่อประยุกต์โปรแกรม)**, GitHub, Google Drive |
| **4. Memory (หน่วยความจำ)** | ข้อมูลที่คงอยู่ต่อเนื่องข้ามขั้นตอน ข้าม **Session (วาระการทำงาน)** และข้าม **Agent (เอเจนต์ตัวอื่น)** (**Persists across steps, sessions, and agents**) | บริบทโปรเจกต์, กฎที่จำไว้, ประวัติการตัดสินใจ |

> ⚠️ **ระวังจำสับสน (Tools vs Skills vs Connectors):**
> - **Tools (เครื่องมือ)** = คำสั่งพื้นฐาน 1 อย่าง (เช่น อ่านไฟล์เดียว)
> - **Skills (ทักษะ)** = ชุดความสามารถที่นำหลาย Tools มาประกอบกันเพื่อใช้ซ้ำ
> - **Connectors (ตัวเชื่อมต่อ)** = สะพานเชื่อมออกไปนอกระบบไฟล์ในเครื่อง (เช่น DB, API ภายนอก)

---

## 3. Agentic SDLC (วงจรพัฒนาซอฟต์แวร์แบบเอเจนต์ — 4 กระบวนการวนซ้ำ)

ต่างจาก **Traditional SDLC (วงจรพัฒนาซอฟต์แวร์แบบดั้งเดิม)** ที่เดินหน้าเป็นลำดับขั้นยาวๆ **Agentic SDLC (วงจรพัฒนาซอฟต์แวร์แบบเอเจนต์)** เป็นวงจรวนซ้ำ (**Iterative — ทำซ้ำเพื่อปรับปรุง**) ที่ประกอบด้วย **4 กระบวนการ**:

```mermaid
flowchart LR
    S["1. Spec<br/>(กำหนดสเปก/เงื่อนไข)"] --> G["2. Generate<br/>(Agent สร้างแผนและโค้ด)"]
    G --> V["3. Verify<br/>(รันเทสต์และตรวจสอบ)"]
    V --> R["4. Refine<br/>(ปรับปรุงแก้ไขจุดที่ยังไม่ผ่าน)"]
    R --> S
```

1. **Spec (กำหนดสเปก):** กำหนดเป้าหมาย ข้อจำกัด และ **Acceptance criteria (เกณฑ์การยอมรับ)** ให้ชัดเจน
2. **Generate (สร้างชิ้นงาน):** ให้ AI agent วางแผนและสร้างโค้ด/ชิ้นงาน
3. **Verify (ตรวจสอบยืนยัน):** ตรวจสอบผลลัพธ์ด้วยการรัน **Test suite (ชุดการทดสอบ)**, **Linter (เครื่องมือตรวจรูปแบบและไวยากรณ์โค้ด)**, หรือการตรวจโค้ด
4. **Refine (ปรับปรุงแก้ไข):** นำผลจาก Verify มาปรับปรุงสเปกหรือให้ agent แก้ไขซ้ำจนกว่าจะได้คุณภาพที่ต้องการ

---

## 4. Best Practices (แนวปฏิบัติที่ดี) vs Failure Modes (รูปแบบความล้มเหลว) — ออกสอบจากบท L14!

| Best Practice (แนวปฏิบัติที่ดี) | Failure Mode ที่ต้องเลี่ยง (รูปแบบความล้มเหลว) |
|---|---|
| **Spec-first (กำหนดสเปกให้ชัดก่อนลงมือ)** | **Prompt-and-pray (สั่งแบบคลุมเครือแล้วหวังให้ถูก)** — สั่งสั้นๆ ไม่บอกเงื่อนไข |
| **Verification-driven (ขับเคลื่อนด้วยการตรวจสอบ/รันเทสต์จริง)** | **Confidence by plausibility (มั่นใจเพราะโค้ดดูน่าเชื่อถือ)** — เชื่อตามตาเห็นโดยไม่รันเทสต์ |
| **Context File Discipline (จัดระเบียบไฟล์บริบทให้ชัดเจน)** | **Context starvation (ภาวะขาดแคลนบริบท)** — agent ไม่รู้กฎ/โครงสร้างโปรเจกต์ |
| **Incremental Delegation (มอบหมายงานแบ่งเป็นขั้นย่อย)** | **Overlong sessions (เซสชันยาวเกินไปจนบริบทล้น)** — สั่งงานใหญ่ทีเดียวจนหลุดเป้าหมาย |
| **Commit Granularity (แบ่ง Commit เป็นหน่วยย่อยที่ตรวจได้)** | **Ownership Transfer (โยนความรับผิดชอบทั้งหมดให้ AI)** — ไม่ตรวจทานก่อน merge |

> 📌 **ทบทวนเพิ่ม:** สามารถอ่านรายละเอียดเพิ่มเติมได้ในบท [L14 Agentic Software Engineering](#se-14)
