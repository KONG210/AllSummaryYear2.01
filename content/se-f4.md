# Final · Part 1.4: Version Control System (VCS)

> ⚡ **สรุป 10 วิ:** บทนี้ตรงกับสไลด์ Final Recap หน้า 27–35 เน้นให้เห็นบทบาทของ **VCS ใน Configuration Management**, **วิวัฒนาการ CVS → SVN → Git**, **File Status Lifecycle 4 สถานะ**, **Decentralized but Centralized**, และ **Git Branching Model (Git Flow)**

## 1. Configuration Management (CM) & วัตถุประสงค์ของ VCS

**Version Control System (VCS)** เป็นองค์ประกอบหนึ่งของ **Configuration Management Process** (ซึ่งเชื่อมโยงทั้งฝั่ง *Project Management Processes* และ *Product Development Processes*)

**Purposes of VCS (3 ข้อหลัก):**
1. **Restoring previous configurations** — กู้คืนสถานะ/เวอร์ชันก่อนหน้าได้
2. **Coordinating changes** — ประสานงานการแก้ไขโค้ดร่วมกันหลายคน
3. **Identifying versions and components** — ระบุและติดตามเวอร์ชันและชิ้นส่วนต่างๆ ของซอฟต์แวร์

---

## 2. เปรียบเทียบวิวัฒนาการ: CVS vs Subversion (SVN) vs Git

| ระบบ | โครงสร้าง | การทำงานหลัก (คำสั่งในสไลด์) |
|---|---|---|
| **CVS** (Centralized) | มี Repository กลางที่เดียว เครื่องลูก (Alice, Bob) เก็บเฉพาะไฟล์งานปัจจุบัน | `checkout` (ดึงจากกลาง) / `checkin` (ส่งขึ้นกลาง) |
| **Subversion / SVN** (Centralized) | มี Repository กลางที่เดียว แต่เครื่องลูกมีโฟลเดอร์ `.svn` เก็บ metadata ช่วยเทียบความต่าง | `update` (ดึงจากกลาง) / `commit` (ส่งขึ้นกลาง) |
| **Git** (Distributed) | **ทุกคนมี Repository เต็มรูปแบบในเครื่องตัวเอง** + มี **Staging Area** ก่อน commit ลง local repo และเชื่อมกับ Remote Repositories หลายแห่งได้ | `add` (เข้า staging) → `commit` (ลง local repo) → `push` / `pull` (เชื่อม remote repo) |

---

## 3. File Status Lifecycle ใน Git (4 สถานะ)

```mermaid
stateDiagram-v2
    [*] --> untracked
    untracked --> staged : add
    staged --> untracked : remove
    staged --> unmodified : commit
    unmodified --> modified : edit
    modified --> staged : add
```

- **untracked:** ไฟล์ใหม่ที่ Git ยังไม่เคยติดตาม
- **staged:** ไฟล์ที่ถูก `add` เข้า staging area พร้อมสำหรับ `commit`
- **unmodified:** ไฟล์ที่ `commit` แล้วและยังไม่มีการแก้ไข
- **modified:** ไฟล์ที่ถูก `edit` หลัง commit ล่าสุด (ต้อง `add` กลับเข้า `staged` ก่อน `commit`)

---

## 4. Decentralized but Centralized & When to Branch

### 4.1 โมเดล Decentralized but Centralized
แม้ Git จะเป็น **Distributed (Decentralized)** ที่ Alice, Bob, David, Clair ต่างก็มี repo ของตัวเอง (และสามารถ *subteam fetches* ระหว่างกันได้) แต่ในทางปฏิบัติทีมมักตั้ง **Central Repository กลางชื่อ `origin`** ไว้เป็นจุดศูนย์รวมในการ `push / pull`

### 4.2 When to Create a New Branch? (4 กรณีในสไลด์หน้า 34)
1. **Adding a new feature** (เพิ่มฟีเจอร์ใหม่)
2. **Working on a new release of the software** (เตรียมปล่อยเวอร์ชันใหม่)
3. **Experimenting with some new changes** (ทดลองปรับเปลี่ยนอะไรใหม่ๆ)
4. **Fixing a bug** (แก้บั๊ก)

### 4.3 The Whole Picture: Git Branching Model (nvie / Git Flow)
- **`master` (main):** เก็บโค้ดที่พร้อมใช้งานจริง (Production) มีการติด **Tag** เวอร์ชัน (เช่น `0.1`, `0.2`, `1.0`)
- **`develop`:** ศูนย์รวมโค้ดที่พัฒนาเสร็จแล้วสำหรับ release ถัดไป
- **`feature branches`:** แตกจาก `develop` เพื่อทำฟีเจอร์ใหม่ เสร็จแล้ว merge กลับ `develop`
- **`release branches`:** แตกจาก `develop` เมื่อเตรียมปล่อยเวอร์ชัน (เช่น `1.0`) ทำเฉพาะ bugfixes แล้ว merge เข้าทั้ง `master` และ `develop`
- **`hotfixes`:** แตกจาก `master` ทันทีเมื่อเจอ **severe bug บน production** (เช่น `hotfix 0.2`) แก้เสร็จต้อง merge กลับ **ทั้ง `master` และ `develop`**
