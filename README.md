![Project Logo](assets/Readme.png)

## Accessing the Application
To access the application git clone
git clone https://github.com/SUE2023/Profile_Card.git


## Serving Static Files

You can serve this application’s static files (HTML, CSS, JS, and images) on **Linux**, **Windows**, or **macOS** using any of the following methods.

---

### 1. Using Python (Cross-Platform)

If you have Python installed, you can start a simple HTTP server from your project directory:

```bash
python3 -m http.server 8000


Visit: http://localhost:8000


2. Using Node.js

If Node.js is installed, install a lightweight server such as serve or http-server.

Using serve:

npm install -g serve
serve .


Using http-server:

npm install -g http-server
http-server . -p 8080


Visit: http://localhost:8080

3. Using NGINX (Recommended for Production)

Configure NGINX to point to your static directory:

server {
    listen 80;
    server_name localhost;

    location / {
        root /path/to/static/files;
        index index.html;
    }
}


Install NGINX:

Linux: sudo apt install nginx

macOS: brew install nginx

Windows: Download NGINX

Reload NGINX:

sudo nginx -s reload

4. Using Apache HTTP Server

Install:

Linux: sudo apt install apache2

macOS: brew install httpd

Copy your static files to:

Linux: /var/www/html

macOS: /usr/local/var/www

Restart Apache:

sudo systemctl restart apache2


Visit: http://localhost

5. Using VS Code Live Server

If you use Visual Studio Code:

Install the Live Server extension.

Right-click your index.html file.

Select "Open with Live Server".

It will launch your app at something like:
http://127.0.0.1:5500

Summary
Method	                    Linux	    macOS	    Windows	        Best For
Python HTTP Server	        ✅	        ✅	        ✅	            Quick local testing
Node serve / http-server	✅	        ✅	        ✅	            Modern JS apps
NGINX	                    ✅	        ✅	        ✅	            Production or advanced setup
Apache	                    ✅	        ✅	        ✅	            Production or PHP apps
VS Code Live Server	        ✅	        ✅	        ✅	            Local development
