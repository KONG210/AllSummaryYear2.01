# Final · Part 1.4 สรุปก่อนสอบ: Version Control System (ระบบควบคุมเวอร์ชัน — VCS)

## 📌 องค์ประกอบสำคัญที่ออกสอบ
- **VCS Purposes (วัตถุประสงค์ของระบบควบคุมเวอร์ชัน 3 ข้อ):** (1) Restoring previous configurations (กู้คืนเวอร์ชันก่อนหน้า) · (2) Coordinating changes (ประสานงานการแก้ไข) · (3) Identifying versions and components (ระบุเวอร์ชันและองค์ประกอบ)
- **CVS / SVN vs Git:**
  - CVS (`checkout`/`checkin`) & SVN (`update`/`commit` + `.svn` metadata ข้อมูลกำกับ) = **Centralized (แบบรวมศูนย์)**
  - Git (`add` → `staging area พื้นที่พัก` → `commit` ลง local repo คลังในเครื่อง → `push`/`pull` remote repo คลังระยะไกล) = **Distributed (แบบกระจายศูนย์)**
- **File Status Lifecycle (วงจรสถานะไฟล์ 4 สถานะ):** `untracked (ยังไม่ติดตาม)` ↔ `staged (ในพื้นที่พัก)` → `unmodified (ยังไม่แก้)` → `modified (แก้ไขแล้ว)` → `staged`
- **Decentralized but Centralized (กระจายศูนย์แต่มีจุดรวมศูนย์):** ทุกคนมี local repo + subteam fetch (ดึงข้ามทีมย่อย) ได้ แต่แชร์จุดกลางที่ `origin` (คลังกลางมาตรฐาน)
- **When to Branch (เมื่อไรควรแตกกิ่ง 4 ข้อ):** New feature (ฟีเจอร์ใหม่) · New release (เตรียมปล่อยเวอร์ชัน) · Experimenting (ทดลองใหม่) · Fixing a bug (แก้บั๊ก)
- **Git Flow Branches (กิ่งใน Git Flow):** `master` (production ใช้งานจริง + tags ป้ายเวอร์ชัน), `develop` (รวมโค้ดพัฒนา), `feature` (แตก/กลับ `develop`), `release` (แตกจาก `develop` ทำ bugfixes แล้ว merge เข้า **ทั้ง `master` และ `develop`**), `hotfixes` (แก้ severe bug แตกจาก **`master`** แล้ว merge กลับ **ทั้ง `master` และ `develop`**)
