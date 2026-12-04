# Lab 12 · Apache, MySQL, PHP Installation (LAMP)

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#sys-12-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [ลากจับคู่คำสั่ง](#match:sys-cmds) · [สรุปย่อก่อนสอบ](#sys-12-quick)

> 📌 ITDS212 Computer System Lab #12 · รศ.ดร.สุดสงวน งามสุริยโรจน์ · October 21, 2025

## ภาพรวมของแล็บ

> ⚡ **สรุป 10 วิ:** **LAMP** = **L**inux + **A**pache + **M**ySQL + **P**HP · ตั้ง VirtualBox เป็น **Bridged Adapter** (+ proxy ถ้าใช้เน็ตมหิดล) · Web root อยู่ `/var/www/html`, ไฟล์ config หลักคือ `/etc/apache2/apache2.conf` · คุม service ด้วย `systemctl` (`reload` โหลด config โดยไม่หยุด vs `restart` หยุดแล้วเริ่มใหม่) · ลง **phpMyAdmin** ต้อง copy config ไป `conf-available` แล้ว **`a2enconf phpmyadmin`** + `reload` · เชื่อม MySQL จาก PHP ด้วย `mysqli_connect`

```mermaid
flowchart LR
    Win["Windows Browser / WinSCP (SFTP :22)"] -->|"HTTP :80"| Ap["Apache2 (/var/www/html)"]
    Ap -->|"mod_php / .php"| PHP["PHP (info.php / logindb.php / testdb.php)"]
    Ap -->|"a2enconf phpmyadmin"| PMA["phpMyAdmin (/phpmyadmin)"]
    PHP -->|"mysqli_connect"| DB[("MySQL Server (student.stable)")]
    PMA --> DB
```

*(หมายเหตุจากสไลด์: การวัดผลวิชานี้ — เข้าเรียน 80%, รายงานผลแลป 25%, ทดสอบย่อยทุกอาทิตย์ 25%, กลางภาค 25%, ปลายภาค 25%)*

---

## 1. ติดตั้งและจัดการ Apache Web Server

### 🔹 ขั้นตอนเตรียมเครื่องและติดตั้ง Apache2
1. **VirtualBox Network:** เปลี่ยน Attached to เป็น **Bridged Adapter**
2. **ถ้าใช้ Network ภายในมหิดล** ให้ตั้งค่า **proxy** ก่อน:
   ```bash
   sudo nano /etc/apt/apt.conf.d/proxy
   # ใส่บรรทัด: Acquire::http::proxy "http://<user>:<password>@proxy-sa.mahidol:8080";

   export http_proxy="http://usrname:passwrd@host:port"
   ```
3. **ทดสอบออก Internet และติดตั้ง Apache:**
   ```bash
   sudo apt update
   sudo apt install apache2
   ip address                      # ตรวจสอบ IP ของ server (เช่น 10.34.10.103)
   ```
4. เปิด browser บน Windows ไปที่ `http://<server IP>` → จะเห็นหน้า **Apache2 Default Page** (`It works!`)
5. **สร้างหน้าเว็บทดสอบเองใน Document Root (`/var/www/html`):**
   ```bash
   cd /var/www/html
   sudo mv index.html index.old
   sudo nano index.html
   ```
   ```html
   <html>
   <body>
   student id <br>
   student name <br>
   </body>
   </html>
   ```

### 🔹 ตรวจสถานะและคำสั่งจัดการ Service (`systemctl`)
```bash
sudo systemctl is-active apache2       # เช็กว่าทำงานอยู่ไหม (active)
sudo systemctl is-enabled apache2      # เช็กว่าเปิดอัตโนมัติตอน boot ไหม (enabled)
sudo systemctl status apache2          # ดูรายละเอียด PID, สถานะ, log

sudo systemctl stop apache2            # หยุดทันที → เข้าเว็บไม่ได้
sudo systemctl start apache2           # เริ่มทำงาน
sudo systemctl restart apache2         # หยุดแล้วเริ่มใหม่
sudo systemctl reload apache2          # อ่าน config ใหม่โดยไม่หยุดให้บริการ
sudo systemctl disable apache2         # ปิด auto-start ตอน boot
sudo systemctl enable apache2          # เปิด auto-start ตอน boot
```
**แบบฝึกในสไลด์:** Stop service → ทดลองเข้าเว็บเดิม (เข้าไม่ได้) → Restart service → ทดลองเข้าเว็บใหม่ (เข้าได้)

| เปรียบเทียบ | คำสั่ง A | คำสั่ง B |
|---|---|---|
| **การโหลด config** | **`restart`:** หยุด process แล้วเริ่มใหม่ (connection หลุด) | **`reload`:** อ่าน config ใหม่ **โดยไม่หยุดให้บริการ** |
| **ผลของคำสั่ง** | **`start` / `stop`:** มีผล **เดี๋ยวนี้** | **`enable` / `disable`:** มีผล **ตอน boot เครื่องครั้งถัดไป** |

### 🔹 Configuration Files (`/etc/apache2`)
| Path | หน้าที่ |
|---|---|
| **`/etc/apache2/apache2.conf`** | **Main Apache global configuration file** |
| `/etc/apache2/conf-available` | stores available configurations |
| `/etc/apache2/conf-enabled` | contains enabled configurations |
| `/etc/apache2/mods-available` | contains available modules |
| `/etc/apache2/mods-enabled` | contains enabled modules |
| `/etc/apache2/sites-available` | contains configuration file for available sites (**virtual hosts**) |
| `/etc/apache2/sites-enabled` | contains configuration file for enabled sites (**virtual hosts**) |

*(คำสั่งเสริมจากสไลด์ 14: `ls -l /etc/apache2` จะเห็น `envvars`, `magic`, `ports.conf` ด้วย)*

### 🔹 SSH Server + WinSCP (โอนไฟล์จาก Windows)
```bash
sudo apt install openssh-server
```
- บน Windows ดาวน์โหลด **WinSCP** (`https://winscp.net/eng/downloads.php`)
- Login เข้า Ubuntu ด้วย File protocol **SFTP**, Port **22**, Host name (IP), Username / Password ของ Ubuntu → สร้างหน้าเว็บใหม่แล้วโอนไปยัง Ubuntu และทดสอบเข้าดูผ่าน browser

---

## 2. ติดตั้ง MySQL, PHP และ phpMyAdmin

### 🔹 ติดตั้ง MySQL และ PHP
```bash
sudo apt update
sudo apt install -y mysql-server mysql-client
mysql -V                                         # ตรวจ version ของ mysql

sudo apt install -y libapache2-mod-php php-mysql php-cgi php-common php-mbstring
php -v                                           # ตรวจ version ของ php
```
**ทดสอบ PHP ผ่านเว็บ (`info.php`):**
```bash
cd /var/www/html
sudo nano /var/www/html/info.php
```
```php
<?php
phpinfo();
?>
```
เปิด browser ไปที่ `http://<server's ip address>/info.php` (เช่น `http://10.34.1.44/info.php`) ต้องขึ้นหน้าข้อมูล PHP Version

### 🔹 ติดตั้งและเปิดใช้งาน phpMyAdmin
```bash
sudo apt install -y phpmyadmin php-zip php-gd php-json php-curl
# ระหว่างติดตั้ง:
# 1) Configure database for phpmyadmin with dbconfig-common? → <Yes>
# 2) ตั้ง MySQL application password for phpmyadmin → ห้ามลืมเด็ดขาด!!

sudo cp /etc/phpmyadmin/apache.conf /etc/apache2/conf-available/phpmyadmin.conf
sudo a2enconf phpmyadmin                         # enable config ที่ copy ไว้
sudo systemctl reload apache2                    # โหลด config ใหม่
```
- ทดสอบ Login ที่ `http://<server's ip address>/phpmyadmin/` · user: **`phpmyadmin`** · password: ที่ตั้งไว้

### 🔹 ตรวจสอบสถานะ Process ทั้ง 3 ตัว
```bash
ps -ef | grep apache2     # เห็น root และ www-data รัน /usr/sbin/apache2 -k start
ps -ef | grep mysql       # เห็น mysql รัน /usr/sbin/mysqld --daemonize
ps -ef | grep php
```

---

## 3. การใช้ MySQL ที่ Command Line (CLI)

### 🔹 เข้าใช้งานเบื้องต้นและตารางคำสั่งที่ใช้บ่อย
```bash
mysql -u phpmyadmin -p          # ใส่ password ที่ตั้งไว้ (พิมพ์ exit เพื่อออก)
```
```sql
show databases;                 -- ดูรายชื่อฐานข้อมูล (เช่น information_schema, phpmyadmin)
use phpmyadmin;                 -- เลือกฐานข้อมูลที่จะใช้
show tables;                    -- ดูรายชื่อตารางทั้งหมด (19 rows เช่น pma__bookmark, ...)
describe [table_name];          -- ดูโครงสร้างคอลัมน์ (หรือ show columns from [table_name];)
drop database [db_name];        -- ลบฐานข้อมูล
drop table [table_name];        -- ลบตาราง
SELECT * FROM [table_name] WHERE [field] = "value" ORDER BY [col];
```

### 🔹 สร้าง User ใหม่ (เข้าด้วยสิทธิ์ `root`)
```bash
sudo mysql -u root -p
```
```sql
select user from mysql.user;                     -- ดู user ทั้งหมด (debian-sys-maint, phpmyadmin, root...)
create user ict identified by 'ict555';          -- สร้าง user ใหม่ชื่อ ict รหัส ict555
grant all privileges on *.* to 'ict';            -- ให้สิทธิ์ทั้งหมดทุกฐานข้อมูล/ตาราง
exit;
```

### 🔹 สร้างฐานข้อมูล `student`, ตาราง `stable` และเพิ่มข้อมูล (ตามสไลด์ 42–45)
```bash
mysql -u ict -p
```
> ⚠️ **หมายเหตุจากสไลด์ 42–43:**
> - ในสไลด์ลองรัน `select user from mysql.user;` ด้วย user `ict` ได้ `ERROR 1142 (42000): SELECT command denied to user 'ict'@'localhost' for table 'user'` (แต่ `show databases;` ใช้งานได้)
> - **ก่อนใช้คำสั่งเกี่ยวกับ `student` database ต้องใช้คำสั่ง `use student;` ก่อนเสมอ!**

```sql
create database student;
show databases;
use student;

create table stable (
    id int not null,
    name varchar(45) not null,
    gender char(1) not null,
    grade varchar(4),
    primary key (id)
);
show tables;

insert into stable values (100, 'somsak', 'M', '3.00');
insert into stable values (101, 'somsri', 'F', '3.25');
insert into stable values (102, 'somjai', 'F', '2.50');

select * from stable;
```

---

## 4. การใช้ MySQL ผ่าน PHP (`logindb.php` & `testdb.php`)

### 🔹 1) ไฟล์ `logindb.php` — ทดสอบเชื่อมต่อ MySQL (สไลด์ 46–47)
```php
<?php
$servername = "localhost";
$username = "phpmyadmin";
$password = "ict8565";    // ใช้ password ของตัวเองที่ตั้งไว้

// create connection
$conn = mysqli_connect($servername, $username, $password);

// check connection
if (!$conn) {
    die("connection failed: " . mysqli_connect_error());
}
echo "connection successfully";
?>
```
```bash
php logindb.php
# Output: connection successfully
```

### 🔹 2) ไฟล์ `testdb.php` — เชื่อมต่อ DB `student` แล้ว Query ตาราง `stable` (สไลด์ 48–49)
```php
<?php
$servername = "localhost";
$username = "ict";
$password = "ict555";
$dbname = "student";

// create connection
$conn = mysqli_connect($servername, $username, $password, $dbname);

// check connection
if (!$conn) {
    die("connection failed: " . mysqli_connect_error());
}
echo "connection successfully";

$sql = "select id, name, gender, grade from stable";
$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) > 0) {
    // output data of each row
    while ($row = mysqli_fetch_assoc($result)) {
        echo "<\n>" . "id: " . $row["id"] . "-name:" . $row["name"];
    }
} else {
    echo "0 results";
}
mysqli_close($conn);
?>
```
```bash
php testdb.php
# Output ตามสไลด์:
# connection successfully<
# >id: 100-name:somsak<
# >id: 101-name:somsri<
# >id: 102-name:somjai
```
*(สังเกตในสไลด์เขียน `"<\n>"` เลยมีเครื่องหมาย `<` และ `>` ติดมากับการขึ้นบรรทัดใหม่ใน output)*
