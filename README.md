# Paras Dubey — Full-Fledged DevOps Portfolio Website

## Project Structure
```text
paras-dubey-portfolio/
├── index.html          # Semantic HTML5 page structure
├── css/
│   ├── style.css       # Core design system, themes, glassmorphism, responsive layout
│   └── animations.css  # Preloader, scroll reveals, keyframes, data-flow pulses
├── js/
│   ├── particles.js    # Interactive HTML5 Canvas constellation engine
│   └── script.js       # Interactive terminal, AWS explorer, telemetry chart, modals
├── assets/
│   └── favicon.svg     # Custom vector favicon
└── nginx.conf          # Production-ready Nginx server block
```

## Quick Serve Options

### 1. Serve on Ubuntu / EC2 with Nginx
```bash
sudo mkdir -p /var/www/paras-dubey-portfolio
sudo cp -r * /var/www/paras-dubey-portfolio/
sudo cp nginx.conf /etc/nginx/sites-available/paras-portfolio
sudo ln -s /etc/nginx/sites-available/paras-portfolio /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

### 2. Local Preview (Python)
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080` in your browser.

### 3. Serve with Docker
```bash
docker run -d -p 8080:80 -v $(pwd):/usr/share/nginx/html:ro nginx:alpine
```
