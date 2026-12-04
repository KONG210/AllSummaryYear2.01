# Lab 9 · สรุปก่อนสอบ

> 🎯 **ฝึก:** [แบบฝึกหัด Lab 9](#sys-9-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [สรุปละเอียด](#sys-9)

- **Observability:** เฝ้าดู CPU, Memory, I/O ตั้งแต่ kernel ถึง user apps · **CPU > 80% ต่อเนื่อง** = CPU ไม่พอ หรือมี **security incident / software error**
- **`top` / `htop`:** ดู process แบบ real-time (`htop` มีสีสันดูง่ายกว่า)
  - **`Shift+P`** = เรียงตาม CPU (**default**) · **`Shift+M`** = Memory · **`Shift+S`** = Time
- **`ps` / `pgrep` / `kill`:**
  - `ps -ux` = process ของ **account ตัวเอง** · `ps -aux` = **ทุก process ของทุก user**
  - `pgrep -u <user>` = ดู PID ของ user นั้น · `pgrep -c -u <user>` = **นับจำนวน**
  - `kill [option] [PID]` (default signal = `TERM`, บังคับฆ่า = `-9` / `SIGKILL`, ดูรายการ = `-l`)
- **Environment Variables:** เก็บค่าสภาพแวดล้อมตอน login
  - ตัวหลัก: **`USER`**, **`HOME`**, **`SHELL`**, **`LOGNAME`**, **`PATH`** (ค้นคำสั่งซ้าย→ขวา), **`LANG`**, **`TERM`**
  - **`echo $VAR`** (ต้องมี `$`, ถ้าไม่มี `$` จะพิมพ์ชื่อตรงๆ) vs **`printenv VAR`** (**ไม่มี `$`**)
  - **`env`** = แสดงทั้งหมด · **`export NAME=Value`** = Global (สืบทอดให้ child shell) · **`NAME=Value`** = Local (เฉพาะ terminal นี้) · **`/etc/environment`** = System-wide (ทั้งเครื่อง)
