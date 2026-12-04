# Lab 11 · Process and Threads

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#sys-11-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [สรุปย่อก่อนสอบ](#sys-11-quick)

> 📌 ITDS212 Computer System Lab #11 · รศ.ดร.สุดสงวน งามสุริยโรจน์ & ดร.วรรณรัช สันติอมรทัต · October 22, 2026
> ⚠️ ไฟล์ Lab #11 มีรายการโปรแกรม (`fork1.c–fork3.c`, `thread1.c–thread5.c`) ซึ่งซอร์สโค้ดจริงอยู่ในสไลด์เลคเชอร์ที่ไม่ได้แนบมา ความรู้ด้านล่างเป็นหลัก `fork()` และ `pthread` มาตรฐาน

## ภาพรวมของแล็บ

> ⚡ **สรุป 10 วิ:** `fork()` สร้าง **process ใหม่** ที่ **แยกหน่วยความจำ** จาก parent (คืน `< 0` ล้มเหลว, **`0` = child**, **`> 0` = parent ได้ PID ของ child** · เรียกติดกัน $n$ ครั้งได้ **$2^n$ processes**) · ส่วน `pthread_create()` สร้าง **thread ใหม่** ที่ **แชร์หน่วยความจำร่วมกัน** ภายใน process เดียว ต้อง compile ด้วย **`-lpthread`** และป้องกัน race condition ด้วย **mutex**

## 1. งานที่ต้องทำ (ตามสไลด์ Lab #11)
- **Objectives:**
  1. เรียนรู้การสร้าง process ด้วย **`fork()`**
  2. เรียนรู้การสร้าง threads ด้วย **pthread functions**
- สร้าง, compile และรันโปรแกรม: **`fork1.c`, `fork2.c`, `fork3.c`, `thread1.c`, `thread2.c`, `thread3.c`, `thread4.c`, `thread5.c`** พร้อมแสดง source code และ outputs
- ส่งเป็น 1 PDF ชื่อ `6887xxx_lab11.pdf`

---

## 2. Process (`fork()`) vs Thread (`pthread`)

```mermaid
flowchart LR
    subgraph P["fork() → หลาย Process (แยก Address Space)"]
        P0["Parent Process (fork() > 0 = child PID)"] -->|"fork()"| C0["Child Process (fork() == 0, copy memory)"]
    end
    subgraph T["pthread_create() → หลาย Thread (แชร์ Address Space)"]
        M["Shared Memory (Global, Heap)"] --- T1["Thread 1"]
        M --- T2["Thread 2"]
    end
```

| เปรียบเทียบ | Process (`fork()`) | Thread (`pthread`) |
|---|---|---|
| **หน่วยความจำ** | **แยกกัน** (child ได้ copy จาก parent) | **ใช้ร่วมกัน** (global/heap) ภายใน process เดียว |
| **สร้างด้วย** | `fork()` | `pthread_create()` |
| **ค่าใช้จ่าย (Overhead)** | หนักกว่า | เบากว่า เร็วกว่า |
| **ตัวแปร Global** | แก้ใน child ไม่กระทบ parent | แก้แล้ว **ทุก thread เห็น** (เสี่ยง race condition) |

---

## 3. การสร้าง Process ด้วย `fork()`

```c
#include <stdio.h>
#include <unistd.h>
#include <sys/wait.h>

int main() {
    pid_t pid = fork();
    if (pid < 0) {
        printf("fork failed\n");
    } else if (pid == 0) {
        printf("Child: PID=%d, parent=%d\n", getpid(), getppid());
    } else {
        wait(NULL);                       // รอให้ child จบก่อน
        printf("Parent: PID=%d, child=%d\n", getpid(), pid);
    }
    return 0;
}
```

| ค่าที่ `fork()` คืนกลับมา | หมายถึง |
|---|---|
| **`< 0`** | สร้างไม่สำเร็จ |
| **`0`** | โค้ดกำลังรันใน **Child process** |
| **`> 0`** | โค้ดกำลังรันใน **Parent process** (ค่าที่ได้คือ **PID ของ Child**) |

> 🧮 **สูตรจำนวน Process:** เรียก `fork()` ต่อกัน $n$ ครั้งโดยไม่มี `if` กรอง → เกิดทั้งหมด **$2^n$ processes** (เช่น `fork(); fork(); fork();` = $2^3 = 8$ processes)

---

## 4. การสร้าง Thread ด้วย `pthread`

```c
#include <stdio.h>
#include <pthread.h>

void *worker(void *arg) {
    int id = *(int *)arg;
    printf("Thread %d running\n", id);
    return NULL;
}

int main() {
    pthread_t t[3];
    int ids[3];
    for (int i = 0; i < 3; i++) {
        ids[i] = i;
        pthread_create(&t[i], NULL, worker, &ids[i]);
    }
    for (int i = 0; i < 3; i++)
        pthread_join(t[i], NULL);         // รอ thread จบ
    return 0;
}
```

```bash
gcc fork1.c -o fork1 && ./fork1
gcc thread1.c -o thread1 -lpthread && ./thread1     # ต้องลิงก์ -lpthread เสมอ!
```

| ฟังก์ชัน | หน้าที่ |
|---|---|
| `pthread_create(&tid, attr, func, arg)` | สร้าง thread ใหม่ให้ไปรันฟังก์ชัน `func(arg)` |
| `pthread_join(tid, &ret)` | รอให้ thread ที่ระบุทำงานจบ |
| `pthread_exit(ret)` | จบการทำงานของ thread ปัจจุบัน |
| `pthread_mutex_lock(&m)` / `unlock(&m)` | ล็อก/ปลดล็อก ป้องกัน **race condition** เมื่อแก้ตัวแปรร่วม |

> ⚠️ ลำดับการพิมพ์ output ของหลาย process / thread **ไม่แน่นอน** ขึ้นอยู่กับ OS scheduler (จนกว่าจะบังคับรอด้วย `wait()` หรือ `pthread_join()`)
