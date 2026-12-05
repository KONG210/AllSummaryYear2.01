# Final · Part 1.1: User Interface Design (การออกแบบ UI)

> ⚡ **สรุป 10 วิ:** บทนี้ตรงกับสไลด์ Final Recap หน้า 3–5 มี 3 แกนหลักที่ต้องจำองค์ประกอบให้แม่น: **(1) UI Design Process แบบ Spiral 4 เฟส**, **(2) Theo Mandel's 3 Golden Rules**, และ **(3) UI Design Prototype 2 แบบ (Low-Fidelity vs High-Fidelity)**

![ภาพรวมองค์ประกอบ Part 1 ทฤษฎี 6 หัวข้อ](assets/se-final/se-part1-overview.jpg)

## 1. องค์ประกอบที่ 1: User Interface Design Process (4 เฟสแบบ Spiral)

การออกแบบ UI ไม่ได้ทำครั้งเดียวจบ แต่หมุนวนเป็นเกลียว (**Spiral Model**) เพื่อปรับปรุงซ้ำตามผลทดสอบ โดยมี **4 เฟสหลัก** เรียงตามลำดับ:

```mermaid
flowchart LR
    P1["Phase 1: User, Task, Environmental Analysis"] --> P2["Phase 2: Interface Design"]
    P2 --> P3["Phase 3: Implementation"]
    P3 --> P4["Phase 4: Interface Validation"]
    P4 -.->|"วนรอบใหม่ (Iterative Spiral)"| P1
```

| ลำดับ | เฟส (Phase) | สิ่งที่ทำ / องค์ประกอบสำคัญ |
|---|---|---|
| **Phase 1** | **User, task, environmental analysis** | วิเคราะห์ **ผู้ใช้** (ใครใช้, ทักษะแค่ไหน), **งาน (Task)** (ผู้ใช้ต้องทำอะไรบ้าง), และ **สภาพแวดล้อม** (ใช้อุปกรณ์อะไร, แสง/เสียง, บริบทการใช้งาน) |
| **Phase 2** | **Interface Design** | ออกแบบโครงสร้างหน้าจอ, ลำดับการทำงาน, navigation, layout และสร้าง prototype |
| **Phase 3** | **Implementation** | ลงมือสร้าง/เขียนโค้ดหน้าจอจริงตามดีไซน์ที่วางไว้ |
| **Phase 4** | **Interface Validation** | ตรวจสอบและทดสอบกับผู้ใช้จริงว่าใช้งานได้ตรงตามเป้าหมายและความต้องการหรือไม่ แล้ววนกลับไปปรับปรุงรอบถัดไป |

> 📌 **จุดจำสอบ:** ลำดับเริ่มจาก **วิเคราะห์ (Analysis) → ออกแบบ (Design) → สร้าง (Implementation) → ตรวจสอบ (Validation)** แล้ววนซ้ำแบบ Spiral

---

## 2. องค์ประกอบที่ 2: Golden Rules for Interface Design (Theo Mandel)

กฎทอง 3 ข้อของ **Theo Mandel** ที่ใช้วัดว่า UI ดีหรือไม่ดี:

```mermaid
mindmap
  root((Theo Mandel<br/>3 Golden Rules))
    1. Place the user in control
      ผู้ใช้ควบคุมระบบได้
      ไม่บังคับให้ทำตามระบบแบบไร้ทางเลือก
      มี Undo / Redo / Cancel
    2. Reduce the user's memory load
      ไม่ต้องจำข้อมูลข้ามหน้าจอ
      ใช้ค่าเริ่มต้นที่เหมาะสม
      ใช้ไอคอนและเมนูที่สื่อความหมาย
    3. Make the interface consistent
      ปุ่ม ตำแหน่ง สี ภาษา เหมือนกันทุกหน้า
      พฤติกรรมของปุ่มคาดเดาได้
```

1. **Place the user in control** — ให้ผู้ใช้เป็นคนควบคุม (เช่น ยกเลิกได้, ย้อนกลับได้, ไม่บังคับ flow ที่น่าหงุดหงิด)
2. **Reduce the user's memory load** — ลดภาระความจำของผู้ใช้ (เช่น ไม่ต้องจำรหัสหรือค่าจากหน้าก่อนหน้า, มี autocomplete/default)
3. **Make the interface consistent** — ทำให้หน้าตาสม่ำเสมอทั้งระบบ (เช่น ปุ่ม Save อยู่ตำแหน่งเดิม สีเดิม คำเดิมทุกหน้า)

---

## 3. องค์ประกอบที่ 3: UI Design Prototype (Low-Fidelity vs High-Fidelity)

Prototype คือตัวต้นแบบสำหรับทดลองก่อนสร้างจริง แบ่งเป็น **2 ประเภทใหญ่**:

| ประเด็นเปรียบเทียบ | Low-Fidelity Prototype | High-Fidelity Prototype |
|---|---|---|
| **ลักษณะ** | เรียบง่าย หยาบ (**Simple and rough**) | ละเอียด สมจริง (**Highly detailed**), มี UI elements, content, interaction (รวม **animations & transitions**) |
| **จุดเน้น** | โครงสร้างพื้นฐานและฟังก์ชันหลัก ตัดรายละเอียดความสวยงามออก | เลียนแบบผลิตภัณฑ์จริงให้ใกล้เคียงที่สุด |
| **ประโยชน์หลัก** | ใช้เก็บ **early-stage feedback** และ **brainstorming** ช่วงเริ่มต้น | ใช้ทำ **accurate user testing**, สาธิตดีไซน์สุดท้าย, และ **validate design / usability / functionality** ก่อนพัฒนาจริง |
| **ตัวอย่าง** | Paper prototypes, Click-through prototypes (wireframe ง่ายๆ) | Digital code-free prototypes (เช่น Figma interactive), Coded prototypes |

> ⚠️ **ระวังข้อสอบหลอก:**
> - ถ้าโจทย์ถามว่า *"อยากระดมสมองและเก็บ feedback ช่วงแรกอย่างรวดเร็ว"* → ตอบ **Low-fidelity** (เช่น Paper prototype)
> - ถ้าโจทย์ถามว่า *"อยากทดสอบ usability ให้แม่นยำและแสดง animation/interaction ใกล้เคียงของจริงก่อนเขียนโปรแกรม"* → ตอบ **High-fidelity**
