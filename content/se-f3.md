# Final · Part 1.3: Implementation & Code Review

> ⚡ **สรุป 10 วิ:** บทนี้ตรงกับสไลด์ Final Recap หน้า 19–26 ครอบคลุมวงจรการพัฒนาโค้ดให้มีคุณภาพ: **Implementation 4 ขั้น → Good Implementations 6 ด้าน → Style Guide 3 กฎ → Comment Best Practices 9 ข้อ → Debugging 4 เฟส → Refactoring (Code Smells & Actions) → Fagan Inspection 6 ขั้น vs Modern Code Review**

## 1. Implementation & Good Implementations

**Implementation** คือการแปลง *Detailed Design* ให้เป็นโปรแกรมที่ทำงานได้จริง ผ่าน 4 ขั้นตอนต่อเนื่อง:

```mermaid
flowchart LR
    S1["1. Writing code"] --> S2["2. Unit testing"]
    S2 --> S3["3. Debugging"]
    S3 --> S4["4. Configuration management"]
```

**Good Implementations 6 องค์ประกอบ (สไลด์หน้า 20):**
1. **Readability** (อ่านเข้าใจง่าย)
2. **Maintainability** (ดูแล/แก้ไขต่อได้ง่าย)
3. **Performance** (ประสิทธิภาพดี)
4. **Traceability** (เชื่อมโยงกลับไปหา design/requirements ได้)
5. **Correctness** (ทำงานถูกต้อง)
6. **Completeness** (ครบถ้วนตามสเปก)

---

## 2. Style Guide & Best Practices for Code Comments

### 2.1 The Style Guide (3 กลุ่มกฎ)
1. **Rules to avoid dangers** — กฎเพื่อหลีกเลี่ยงอันตราย/บั๊กที่เกิดบ่อย
2. **Rules to enforce best practices** — กฎเพื่อบังคับใช้แนวปฏิบัติที่ดี
3. **Rules to ensure consistency** — กฎเพื่อความสม่ำเสมอของทีม

### 2.2 Best Practices for Writing Code Comments (9 กฎของ Ellen Spertus)
| กฎข้อที่ | หลักการ | ความหมายที่ออกสอบ |
|---|---|---|
| **Rule 1** | Comments should not duplicate the code | อย่าเขียนคอมเมนต์ซ้ำสิ่งที่โค้ดบอกตรงๆ อยู่แล้ว (เช่น `i++; // increment i`) |
| **Rule 2** | Good comments do not excuse unclear code | คอมเมนต์ดีแค่ไหนก็ไม่ใช่ข้ออ้างให้เขียนโค้ดอ่านยาก |
| **Rule 3** | If you can't write a clear comment, there may be a problem with the code | ถ้าอธิบายเป็นคอมเมนต์ให้ชัดไม่ได้ แปลว่าโค้ดอาจมีปัญหา ควรแก้โค้ด |
| **Rule 4** | Comments should dispel confusion, not cause it | คอมเมนต์ต้องช่วยคลายความสับสน ไม่ใช่ทำให้งงกว่าเดิม |
| **Rule 5** | Explain unidiomatic code in comments | ถ้าจำเป็นต้องเขียนโค้ดแบบไม่ปกติ/ไม่เป็นไปตามสำนวนภาษา ต้องอธิบายเหตุผลไว้ |
| **Rule 6** | Provide links to the original source of copied code | แปะลิงก์ต้นทางเสมอเมื่อนำโค้ดมาจากที่อื่น |
| **Rule 7** | Include links to external references where they will be most helpful | ใส่ลิงก์เอกสารอ้างอิงภายนอกตรงจุดที่ช่วยอธิบายได้ดีที่สุด |
| **Rule 8** | Add comments when fixing bugs | เพิ่มคอมเมนต์อธิบายเมื่อแก้บั๊ก (กันคนอื่นแก้กลับเป็นแบบเดิม) |
| **Rule 9** | Use comments to mark incomplete implementations | ใช้คอมเมนต์ (เช่น `TODO`) ทำเครื่องหมายส่วนที่ยังทำไม่เสร็จ |

---

## 3. Debugging (4 เฟส)

การหาและแก้ข้อผิดพลาดที่พบจากการทดสอบ การตรวจโค้ด หรือการใช้งานจริง มี **4 เฟสเรียงตามลำดับ**:

```mermaid
flowchart LR
    D1["1. Stabilization (reproduction)<br/>ทำซ้ำให้เกิด error ให้ได้"] --> D2["2. Localization<br/>หาตำแหน่งที่ผิดในโค้ด"]
    D2 --> D3["3. Correction<br/>ลงมือแก้โค้ด"]
    D3 --> D4["4. Verification<br/>ตรวจซ้ำว่าหายและไม่พังจุดอื่น"]
```

---

## 4. Refactoring: Code Smells → Refactoring Actions

การปรับปรุงโครงสร้างภายในของโค้ดให้ดีขึ้น **โดยไม่เปลี่ยนพฤติกรรมภายนอก**:

| Code Smells (กลิ่นไม่ดีในโค้ด) | Refactoring Actions (วิธีแก้) |
|---|---|
| Duplicated code (โค้ดซ้ำ) | **Extract method** (ดึงเป็นเมธอด) |
| Long method (เมธอดยาวเกิน) | **Substitute algorithm** (เปลี่ยนอัลกอริทึมให้กระชับ) |
| Large class (คลาสใหญ่เกิน) | **Move method** (ย้ายเมธอดไปคลาสที่เหมาะสม) |
| Switch statement (เงื่อนไข switch ยาว) | **Extract class** (แยกเป็นคลาสย่อย) |
| Feature envy (ใช้ข้อมูลคลาสอื่นมากกว่าตัวเอง) | *(และ actions อื่นๆ ใน refactoring.com/catalog)* |
| Intimacy (คลาสผูกพันล้วงข้อมูลกันลึกเกิน) | |

---

## 5. Inspection Process (Fagan 6 ขั้น) vs Modern Code Review

### 5.1 Fagan Inspection Process (6 ขั้นตอน — ออกสอบบ่อยมาก!)

| ขั้นตอน | หน้าที่ / จุดสำคัญ |
|---|---|
| **1. PLANNING** | ตรวจว่าเอกสารผ่าน entry criteria, จัดหาผู้เข้าร่วมให้เหมาะสม, นัดวันเวลาและสถานที่ |
| **2. OVERVIEW** | อธิบายภาพรวมสิ่งที่จะตรวจให้กลุ่มเข้าใจ และ **มอบหมายบทบาท (roles)** ให้ผู้เข้าร่วม |
| **3. PREPARATION** | ผู้เข้าร่วมแต่ละคนศึกษาเอกสารล่วงหน้าเพื่อเตรียมทำหน้าที่ตามบทบาทของตน |
| **4. INSPECTION** | ประชุมเพื่อ **หา defects เท่านั้น** ⚠️ **(ห้ามถกเถียงหาวิธีแก้หรือดีไซน์ทางเลือกในขั้นนี้!)** |
| **5. REWORK** | ผู้เขียน (Author) นำ defects ทั้งหมดกลับไปแก้ไข |
| **6. FOLLOW-UP** | Moderator หรือทีมตรวจซ้ำเพื่อยืนยันว่าการแก้ได้ผลและ **ไม่เกิด secondary defects** |

### 5.2 Modern Code Review
- แตกต่างจาก Fagan Inspection ตรงที่ **ทำผ่านเครื่องมือ Code Review สมัยใหม่** (เช่น **GitHub**, **Gerrit Code Review**, **Phabricator**)
- วงจร: `Initial code` → `Reviewers` → (ถ้าผ่าน = `Accepted code changes` / ถ้ามีแก้ = `Reviewed code changes` → `Author` → `Reworked code changes` → ส่งให้ `Reviewers` ตรวจอีกรอบ)
