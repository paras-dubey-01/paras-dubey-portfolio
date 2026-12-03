#!/bin/bash
cp /var/www/paras-dubey-portfolio/nginx.conf /etc/nginx/sites-available/paras-portfolio
ln -sf /etc/nginx/sites-available/paras-portfolio /etc/nginx/sites-enabled/paras-portfolio
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
