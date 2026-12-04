# Lab 14 · สรุปก่อนสอบ

> 🎯 **ฝึก:** [แบบฝึกหัด Lab 14](#sys-14-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [สรุปละเอียด](#sys-14)

- **Boot:** **`F8`** = Windows Boot Manager (โหลด OS เข้า RAM) · **`F12`** ช่วง **POST** = เลือกอุปกรณ์บูต
- **NT Architecture:** Layered (**User mode** ↔ **Kernel mode** + Executive Services + Microkernel + **HAL**) · preemptive, reentrant multitasking
- **File Systems:** **FAT** (1977) · **FAT16** = 16-bit → **65,536 clusters**
  - **FAT32:** max volume **32 GB**, max file **4 GB**, cluster 4–32 KB, ใช้ได้เกือบทุก OS (Mac/Linux/PS3-4)
  - **NTFS:** max **16 TB**, cluster **4 KB**, **Auto repair** + **Compression**, Mac อ่านได้อย่างเดียว (read-only)
  - **exFAT:** max **128 PB**, cluster **32 MB**, PS4/PS5, TFAT fault tolerance
- **NTFS Structure:** **PBS** (กัน 16 sectors แรก, มีสำเนาที่กลางดิสก์) + **MFT** (กัน 16 records แรก: Record 1 = MFT, **Record 2 = MFT Mirror**, **Record 3 = Log file** recovery) + **ไฟล์ ≤ 1500 bytes** เก็บใน MFT ได้เลย + Bitmap (`0`/`1`)
- **Registry:** Hierarchical DB เก็บ low-level settings (`Registry Editor`) · Subtrees → Keys → Subkeys
  - **5 Root Subtrees:** `HKEY_CLASSES_ROOT`, `HKEY_CURRENT_USER`, `HKEY_LOCAL_MACHINE`, `HKEY_USERS`, `HKEY_CURRENT_CONFIG`
- **Admin:** สร้าง user ที่ `Settings > Accounts > Family & other users` · **6 Permissions:** Full Control (เปลี่ยนสิทธิ์ + take ownership ได้), Modify, Read & Execute, List Folder Contents, Read, Write (`Properties > Security`) · **Kill process:** Task Manager → คลิกขวา → **`End Task`**
