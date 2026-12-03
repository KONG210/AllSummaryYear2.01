# L14 · สรุปก่อนสอบ (Agentic SE)

## 🧠 ต้องเข้าใจ
- **ASE** = ใช้ AI coding agent ช่วย **plan, implement, test, iterate** (เปลี่ยนวิธีจัดระบบงาน ไม่ใช่แค่ autocomplete)
- **LLM ≠ AI coding agent**:
  - **LLM**: ไม่มี persistent state, ทำ action จริงไม่ได้, ไม่รู้ว่าโค้ดรันผ่านไหม
  - **Agent**: ใช้ LLM เป็นสมอง + **Tools** โต้ตอบไฟล์/shell/test → วางแผน ทำ สังเกตผล วนซ้ำ
- **ประเภท Agent**: Terminal (`Claude Code`, `Gemini CLI`) vs AI-native IDE (`Cursor` = chat panel, `Windsurf` = proactive)
- **Agentic SDLC (4 ขั้น)**: **Spec** → **Generate** → **Verify** (ใช้คนตัดสินใจมากสุด) → **Refine** (เป้าหมายคือ **ปรับปรุง Spec**)

## ⭐ 4 องค์ประกอบของ Agent
| ส่วน | หน้าที่ |
|---|---|
| **Tools** | Action พื้นฐาน (อ่าน/แก้ไฟล์, รัน shell) |
| **Skills** | Prompt/template ใช้ซ้ำ (เช่น `/review`, `/test`) |
| **Connectors** | เชื่อมระบบนอก (GitHub, DB, CI/CD, API) |
| **Memory** | จำข้อมูลข้าม step / session |

## ⭐ Spec ครบ 6 ส่วน & 3 การตัดสินใจตอน Generate
- **Spec (6):** Context · Inputs/Outputs · Behavior rules · **Constraints (สิ่งที่ห้ามทำ)** · Examples (normal/edge/error) · Quality attributes
- **Generate (3):** Which model · Which agent · What context

## ⭐ จับคู่ Practice ดี vs Failure Mode (ออกสอบบ่อย!)
| Practice ดี | Failure Mode ที่ตรงข้าม |
|---|---|
| **Specification-first** | **Prompt-and-pray** |
| **Verification-driven** | **Confidence by plausibility** (Plausible ≠ Correct) |
| **Context File Discipline** (`CLAUDE.md`, `.cursorrules`) | **Context starvation** |
| **Incremental Delegation** | **Overlong agentic sessions** |
| **Commit Granularity** (commit เล็กๆ บ่อยๆ) | **Ownership Transfer** (คิดว่า AI รับผิดชอบแทน) |

## ⚠️ ความเสี่ยง & ขอบเขตการมอบหมาย
- **Blast radius**: ยิ่ง autonomy สูง พลาดยิ่งแรง → เทียบกับ **Reversibility**
  - **Reversible** (แก้ไฟล์, เขียนเทสต์) → ให้ agent ทำแล้วคน review
  - **Irreversible** (DB migration, production deploy) → **คนอนุมัติก่อนเสมอ**
- ความเสี่ยงอื่น: Overreliance & skill loss, IP/License, **Prompt injection** ผ่านระบบนอก
