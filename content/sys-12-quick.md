# Lab 12 · สรุปก่อนสอบ

> 🎯 **ฝึก:** [แบบฝึกหัด Lab 12](#sys-12-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [สรุปละเอียด](#sys-12)

- **LAMP** = Linux + Apache + MySQL + PHP · phpMyAdmin จัดการ MySQL ผ่านเว็บ
- VirtualBox → **Bridged Adapter** · เน็ตมหิดลตั้ง proxy ใน `/etc/apt/apt.conf.d/proxy` (`Acquire::http::proxy ...:8080`)
- `sudo apt update` → `sudo apt install apache2` → `ip address` → เปิด `http://IP` · Document root: **`/var/www/html`**
- `systemctl status | start | stop | restart | reload | enable | disable | is-active | is-enabled apache2`
  - **reload** = โหลด config ไม่หยุดบริการ · **enable/disable** = มีผลตอน boot
- Config: **`/etc/apache2/apache2.conf`** (หลัก) · `conf-` / `mods-` / `sites-` **available** vs **enabled** · sites = virtual hosts
- SSH: `apt install openssh-server` + **WinSCP** (SFTP port 22)
- MySQL & PHP: `apt install -y mysql-server mysql-client` (`mysql -V`) · `apt install -y libapache2-mod-php php-mysql php-cgi php-common php-mbstring` (`php -v`) · ทดสอบ `<?php phpinfo(); ?>` ที่ `/var/www/html/info.php`
- phpMyAdmin: `apt install -y phpmyadmin php-zip php-gd php-json php-curl` → `cp /etc/phpmyadmin/apache.conf /etc/apache2/conf-available/phpmyadmin.conf` → **`a2enconf phpmyadmin`** → `systemctl reload apache2` → `/phpmyadmin/`
- `ps -ef | grep apache2|mysql|php`
- **MySQL CLI:** `create user ict identified by 'ict555';` → `grant all privileges on *.* to 'ict';` → `create database student;` → **`use student;`** (ต้อง use ก่อนเสมอ) → `create table stable (id int not null, name varchar(45) not null, gender char(1) not null, grade varchar(4), primary key (id));` → `insert into stable values ...`
- **PHP (`mysqli`):** `mysqli_connect($server, $user, $pass, $db)` → `mysqli_query($conn, $sql)` → `mysqli_num_rows($result)` → `mysqli_fetch_assoc($result)` → `mysqli_close($conn)`
