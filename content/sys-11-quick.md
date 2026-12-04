# Lab 11 · สรุปก่อนสอบ

> 🎯 **ฝึก:** [แบบฝึกหัด Lab 11](#sys-11-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [สรุปละเอียด](#sys-11)

- `fork()` คืน: **`< 0`** ล้มเหลว · **`0`** = child · **`> 0`** = parent (ค่าคือ PID ของ child) · `getpid()`, `getppid()`, `wait(NULL)`
- เรียก `fork()` $n$ ครั้งติดกัน (ไม่มีเงื่อนไข) → **$2^n$ processes** (3 ครั้ง = 8)
- **Process:** memory แยก (child ได้ copy) · **Thread:** memory ร่วมภายใน process เดียว
- `pthread_create(&t, NULL, func, arg)` · `pthread_join(t, NULL)` · `pthread_exit` · `pthread_mutex_lock/unlock` กัน race condition
- **compile thread:** `gcc thread1.c -o thread1 -lpthread` (ต้องมี `-lpthread`)
- ลำดับ output ไม่แน่นอนขึ้นกับ scheduler
