# Final · Part 1.4: Version Control System (ระบบควบคุมเวอร์ชัน — VCS)

> ⚡ **สรุป 10 วิ:** บทนี้ตรงกับสไลด์ Final Recap (ทบทวนก่อนสอบปลายภาค) หน้า 27–35 เน้นให้เห็นบทบาทของ **VCS (ระบบควบคุมเวอร์ชัน) ใน Configuration Management (การจัดการโครงแบบ)**, **วิวัฒนาการ CVS → SVN → Git**, **File Status Lifecycle (วงจรสถานะของไฟล์) 4 สถานะ**, **Decentralized but Centralized (กระจายศูนย์แต่มีจุดรวมศูนย์)**, และ **Git Branching Model / Git Flow (โมเดลการแตกกิ่งใน Git)**

## 1. Configuration Management (การจัดการโครงแบบ — CM) & วัตถุประสงค์ของ VCS

**Version Control System / VCS (ระบบควบคุมเวอร์ชัน)** เป็นองค์ประกอบหนึ่งของ **Configuration Management Process (กระบวนการจัดการโครงแบบและการเปลี่ยนแปลง)** (ซึ่งเชื่อมโยงทั้งฝั่ง *Project Management Processes — กระบวนการจัดการโครงการ* และ *Product Development Processes — กระบวนการพัฒนาผลิตภัณฑ์*)

**Purposes of VCS (วัตถุประสงค์ของระบบควบคุมเวอร์ชัน 3 ข้อหลัก):**
1. **Restoring previous configurations (การกู้คืนโครงแบบ/เวอร์ชันก่อนหน้า)** — ย้อนกลับไปสถานะเดิมก่อนพังได้
2. **Coordinating changes (การประสานงานการแก้ไขร่วมกัน)** — หลายคนแก้โค้ดพร้อมกันได้โดยไม่ทับงานกัน
3. **Identifying versions and components (การระบุเวอร์ชันและองค์ประกอบ)** — ติดตามว่าโค้ดชุดไหนเป็นเวอร์ชันใดและประกอบด้วยชิ้นส่วนใด

---

## 2. เปรียบเทียบวิวัฒนาการ: CVS vs Subversion (SVN) vs Git

| ระบบ | โครงสร้าง | การทำงานหลัก (คำสั่งในสไลด์) |
|---|---|---|
| **CVS** (**Centralized — แบบรวมศูนย์**) | มี **Repository (คลังเก็บโค้ด)** กลางที่เดียว เครื่องลูก (Alice, Bob) เก็บเฉพาะไฟล์งานปัจจุบัน | `checkout` (ดึงจากคลังกลาง) / `checkin` (ส่งขึ้นคลังกลาง) |
| **Subversion / SVN** (**Centralized — แบบรวมศูนย์**) | มี **Repository (คลังเก็บโค้ด)** กลางที่เดียว แต่เครื่องลูกมีโฟลเดอร์ `.svn` เก็บ **Metadata (ข้อมูลกำกับ)** ช่วยเทียบความต่าง | `update` (ดึงจากคลังกลาง) / `commit` (ส่งขึ้นคลังกลาง) |
| **Git** (**Distributed — แบบกระจายศูนย์**) | **ทุกคนมี Local Repository (คลังเก็บโค้ดในเครื่องตัวเอง) เต็มรูปแบบ** + มี **Staging Area (พื้นที่พักไฟล์ก่อนบันทึก)** ก่อน commit ลง local repo และเชื่อมกับ **Remote Repositories (คลังเก็บโค้ดระยะไกล)** หลายแห่งได้ | `add` (นำเข้าพื้นที่พัก) → `commit` (บันทึกลง local repo) → `push` / `pull` (ส่ง/ดึงกับ remote repo) |

---

## 3. File Status Lifecycle (วงจรสถานะของไฟล์) ใน Git (4 สถานะ)

```mermaid
stateDiagram-v2
    [*] --> untracked
    untracked --> staged : add
    staged --> untracked : remove
    staged --> unmodified : commit
    unmodified --> modified : edit
    modified --> staged : add
```

- **untracked (ยังไม่ถูกติดตาม):** ไฟล์ใหม่ที่ Git ยังไม่เคยบันทึกเข้าระบบควบคุมเวอร์ชัน
- **staged (พร้อมสำหรับ commit ในพื้นที่พัก):** ไฟล์ที่ถูก `add` เข้า **Staging Area (พื้นที่พักไฟล์)** พร้อมสำหรับ `commit`
- **unmodified (ยังไม่ถูกแก้ไข):** ไฟล์ที่ `commit` ลงคลังแล้วและยังไม่มีการแก้ไขใดๆ
- **modified (ถูกแก้ไขแล้ว):** ไฟล์ที่ถูก `edit (แก้ไข)` หลัง commit ล่าสุด (ต้อง `add` กลับเข้า `staged` ก่อน `commit` ใหม่)

---

## 4. Decentralized but Centralized (กระจายศูนย์แต่มีจุดรวมศูนย์) & When to Branch (เมื่อไรควรแตกกิ่ง)

### 4.1 โมเดล Decentralized but Centralized (กระจายศูนย์แต่มีจุดรวมศูนย์)
แม้ Git จะเป็น **Distributed / Decentralized (แบบกระจายศูนย์)** ที่ Alice, Bob, David, Clair ต่างก็มี repo ของตัวเอง (และสามารถทำ **Subteam fetches — การดึงโค้ดระหว่างกลุ่มย่อย** ได้โดยตรง) แต่ในทางปฏิบัติทีมมักตั้ง **Central Repository (คลังกลาง) ชื่อ `origin` (ชื่อมาตรฐานของคลังกลาง)** ไว้เป็นจุดศูนย์รวมในการ `push / pull`

### 4.2 When to Create a New Branch? (เมื่อไรควรสร้าง Branch / กิ่งพัฒนาใหม่ — 4 กรณีในสไลด์หน้า 34)
1. **Adding a new feature (การเพิ่มฟีเจอร์ใหม่)**
2. **Working on a new release of the software (การเตรียมปล่อยซอฟต์แวร์เวอร์ชันใหม่)**
3. **Experimenting with some new changes (การทดลองปรับเปลี่ยนสิ่งใหม่ๆ)**
4. **Fixing a bug (การแก้ไขบั๊ก)**

### 4.3 The Whole Picture: Git Branching Model (โมเดลการแตกกิ่ง nvie / Git Flow)
- **`master` (`main`):** เก็บโค้ดที่พร้อมใช้งานจริง (**Production — สภาพแวดล้อมใช้งานจริง**) มีการติด **Tag (ป้ายกำกับเวอร์ชัน)** (เช่น `0.1`, `0.2`, `1.0`)
- **`develop`:** ศูนย์รวมโค้ดที่พัฒนาเสร็จแล้วสำหรับ **Release (การปล่อยเวอร์ชัน)** ถัดไป
- **`feature branches (กิ่งฟีเจอร์)`:** แตกจาก `develop` เพื่อทำฟีเจอร์ใหม่ เสร็จแล้ว **Merge (ผสานกิ่ง)** กลับ `develop`
- **`release branches (กิ่งเตรียมปล่อยเวอร์ชัน)`:** แตกจาก `develop` เมื่อเตรียมปล่อยเวอร์ชัน (เช่น `1.0`) ทำเฉพาะ **Bugfixes (การแก้บั๊กก่อนปล่อย)** แล้ว merge เข้า **ทั้ง `master` และ `develop`**
- **`hotfixes (กิ่งแก้บั๊กเร่งด่วน)`:** แตกจาก `master` ทันทีเมื่อเจอ **Severe bug (บั๊กร้ายแรง)** บน production (เช่น `hotfix 0.2`) แก้เสร็จต้อง merge กลับ **ทั้ง `master` และ `develop`**

> ⚠️ **ระวังข้อสอบหลอก (กฎ Git Flow):**
> - **`hotfix`** ต้องแตกจาก **`master`** เท่านั้น (ห้ามแตกจาก `develop`!)
> - ทั้ง **`hotfix`** และ **`release`** เมื่อเสร็จแล้วต้อง merge กลับเข้า **ทั้ง `master` และ `develop`** (ไม่ใช่ `master` อย่างเดียว)
> - **`feature`** แตกจาก `develop` และ merge กลับเข้า `develop` เท่านั้น (ไม่ยุ่งกับ `master` โดยตรง)
