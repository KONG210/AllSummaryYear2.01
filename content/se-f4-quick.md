# Final · Part 1.4 สรุปก่อนสอบ: Version Control System

## 📌 องค์ประกอบสำคัญที่ออกสอบ
- **VCS Purposes (3 ข้อ):** (1) Restoring previous configurations · (2) Coordinating changes · (3) Identifying versions and components
- **CVS / SVN vs Git:**
  - CVS (`checkout`/`checkin`) & SVN (`update`/`commit` + `.svn`) = **Centralized**
  - Git (`add` → `staging` → `commit` ลง local repo → `push`/`pull` remote) = **Distributed**
- **File Status Lifecycle (4 สถานะ):** `untracked` ↔ `staged` → `unmodified` → `modified` → `staged`
- **Decentralized but Centralized:** ทุกคนมี local repo + subteam fetch ได้ แต่แชร์จุดกลางที่ `origin`
- **When to Branch (4 ข้อ):** New feature · New release · Experimenting · Fixing a bug
- **Git Flow Branches:** `master` (production + tags), `develop`, `feature`, `release` (only bugfixes), `hotfixes` (แตกจาก `master` แล้ว merge กลับทั้ง `master` และ `develop`)
