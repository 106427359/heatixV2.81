# HEATIX 官网 V2.10 部署说明（阿里云 ECS）

本版本已完成：
- 删除第二屏 S63 3D 展示区。
- 删除首屏「查看S63交互演示」按钮，改为「了解产品 / 获取方案」。
- 保留 V2.9 原开屏动画与 LOGO，不再改动 LOGO。
- 底部表单已接入真实接口 `/api/contact`。
- 底部微信 / QQ 图标支持鼠标悬停显示二维码。
- 后端 Node.js 示例在 `server/` 目录。

---

## 一、本地测试

进入项目根目录：

```bash
python -m http.server 8000
```

打开：

```text
http://localhost:8000
```

注意：只用 Python 静态服务器时，表单接口 `/api/contact` 不会生效；只能测试页面样式。

如要本地测试真实提交：

```bash
cd server
npm install
copy .env.example .env   # Windows
# 或 cp .env.example .env # macOS/Linux
node server.js
```

打开：

```text
http://localhost:3000
```

填写表单提交。

---

## 二、配置 QQ 邮箱 SMTP

你要接收邮件的邮箱是：

```text
2529451139@qq.com
```

需要在 QQ 邮箱中开启 SMTP：

1. 登录 QQ 邮箱网页版。
2. 设置 → 账户。
3. 找到 POP3/IMAP/SMTP/Exchange/CardDAV/CalDAV 服务。
4. 开启 SMTP 服务。
5. 获取「授权码」。

然后编辑：

```text
server/.env
```

把：

```text
SMTP_PASS=请填写QQ邮箱SMTP授权码
```

改成你的授权码。

---

## 三、上传到阿里云 ECS

推荐目录：

```text
/www/wwwroot/heatix
```

上传整个项目后，服务器目录应类似：

```text
/www/wwwroot/heatix
├── index.html
├── styles.css
├── app.js
├── assets/
└── server/
```

---

## 四、安装 Node.js

Ubuntu 系统：

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

CentOS 系统：

```bash
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs
```

检查：

```bash
node -v
npm -v
```

---

## 五、启动后端

```bash
cd /www/wwwroot/heatix/server
npm install
cp .env.example .env
nano .env
```

填好 SMTP 授权码后测试：

```bash
node server.js
```

浏览器访问：

```text
http://服务器IP:3000
```

测试表单提交。

---

## 六、用 PM2 常驻运行

```bash
npm install -g pm2
cd /www/wwwroot/heatix/server
pm2 start server.js --name heatix
pm2 save
pm2 startup
```

---

## 七、Nginx 反向代理示例

如果你的域名是：

```text
www.heatix.com.cn
```

Nginx 配置中加入：

```nginx
server {
    listen 80;
    server_name www.heatix.com.cn heatix.com.cn;

    root /www/wwwroot/heatix;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3000/api/;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

保存后：

```bash
nginx -t
systemctl reload nginx
```

---

## 八、替换二维码

底部二维码路径：

```text
assets/contact/wechat-qr.svg
assets/contact/qq-qr.svg
```

你可以直接替换成 PNG/JPG/SVG。

如果文件名保持不变，不需要改代码。

---

## 九、表单接口在哪里改？

前端表单在 `index.html`：

```html
<form class="contact-form" id="contactForm" data-endpoint="/api/contact">
```

如果你以后接口改成其他地址，只改 `data-endpoint` 即可。

例如：

```html
data-endpoint="https://api.heatix.com.cn/api/contact"
```
