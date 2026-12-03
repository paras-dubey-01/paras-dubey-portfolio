/* ==========================================================================
   PARAS DUBEY — INTERACTIVE PORTFOLIO CONTROLLER
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader
  const preloader = document.getElementById('preloader');
  const preloaderText = document.getElementById('preloaderText');
  const bootSteps = [
    'Mounting AWS VPC routes...',
    'Starting Nginx reverse proxy...',
    'System ready.'
  ];
  bootSteps.forEach((msg, idx) => {
    setTimeout(() => { if (preloaderText) preloaderText.textContent = msg; }, (idx + 1) * 320);
  });
  setTimeout(() => preloader?.classList.add('done'), 1150);

  // 2. Theme Toggle with Persistence
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('pd-theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('pd-theme', next);
    showToast(`Switched to ${next} mode`);
  });

  // 3. Navbar Scroll, Progress Bar & Active Link Scrollspy
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    navbar?.classList.toggle('scrolled', scrollY > 24);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${(scrollY / docHeight) * 100}%`;
    }

    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { passive: true });

  // 4. Mobile Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  menuToggle?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => mobileDrawer?.classList.remove('open'));
  });

  // 5. Typewriter Effect
  const typeEl = document.getElementById('typewriter');
  const roles = [
    'DevOps Engineer',
    'AWS Cloud Architect',
    'Linux Server Admin',
    'Nginx & Docker Builder'
  ];
  let roleIdx = 0, charIdx = 0, deleting = false;

  function typeLoop() {
    if (!typeEl) return;
    const current = roles[roleIdx];
    typeEl.textContent = deleting ? current.slice(0, charIdx--) : current.slice(0, charIdx++);

    let delay = deleting ? 45 : 85;
    if (!deleting && charIdx > current.length) {
      deleting = true;
      delay = 1600;
    } else if (deleting && charIdx < 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      charIdx = 0;
      delay = 350;
    }
    setTimeout(typeLoop, delay);
  }
  typeLoop();

  // 6. Scroll Reveal & Metric Counter Animation
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const metricEls = document.querySelectorAll('.metric-val[data-count]');
  metricEls.forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const isFloat = String(target).includes('.');
    let current = 0;
    const step = target / 45;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = isFloat ? target.toFixed(1) : Math.round(target);
        clearInterval(timer);
      } else {
        el.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
      }
    }, 28);
  });

  // 7. Interactive Terminal CLI
  const termForm = document.getElementById('terminalForm');
  const termInput = document.getElementById('terminalInput');
  const termOutput = document.getElementById('terminalOutput');
  const clearBtn = document.getElementById('clearTerminalBtn');

  const commands = {
    help: 'Available commands: whoami, skills, aws, projects, uptime, contact, theme, clear',
    whoami: 'Paras Dubey — DevOps & AWS Cloud Infrastructure Engineer based in Chandigarh, India.',
    skills: 'AWS (EC2, VPC, ALB, RDS, IAM, SSM, CloudWatch) | Linux (Ubuntu) | Nginx | Apache2 | Docker | PM2 | MySQL/PostgreSQL',
    aws: 'Active Blueprint: Custom VPC -> Public ALB/Nginx -> Private RDS MySQL with PITR + Bastion/SSM.',
    projects: '1) Multi-App EC2 (Next.js + WordPress behind Nginx/ALB) | 2) Two-Tier VPC & PITR Drill | 3) Docker AI & LAMP Stack',
    uptime: '12:30:04 up 365 days, 99.94% availability, load average: 0.14, 0.18, 0.15',
    contact: 'Reach out via the Contact section below or copy email: paras.dubey.devops@example.com'
  };

  function appendTermLine(html) {
    const div = document.createElement('div');
    div.className = 'term-line';
    div.innerHTML = html;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  termForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = termInput.value.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    appendTermLine(`<span class="term-prompt">paras@prod:~$</span> ${escapeHtml(raw)}`);

    if (cmd === 'clear') {
      termOutput.innerHTML = '';
    } else if (cmd === 'theme') {
      themeToggle?.click();
      appendTermLine('<span class="term-success">Theme toggled successfully.</span>');
    } else if (commands[cmd]) {
      appendTermLine(`<span class="term-success">${commands[cmd]}</span>`);
    } else {
      appendTermLine(`<span class="term-muted">bash: ${escapeHtml(cmd)}: command not found. Type 'help'.</span>`);
    }
    termInput.value = '';
  });

  clearBtn?.addEventListener('click', () => { termOutput.innerHTML = ''; });

  // 8. About Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add('active');
    });
  });

  // 9. Tech Stack Category Filter
  const stackCards = document.querySelectorAll('.stack-card');
  document.querySelectorAll('#stackFilters .filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#stackFilters .filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      stackCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 10. Interactive Architecture Explorer
  const archData = {
    edge: {
      badge: 'EDGE LAYER // TRAFFIC ENTRY',
      title: 'Route 53 & Application Load Balancer',
      desc: 'Incoming HTTPS requests resolve via Route 53 and terminate TLS at the AWS Application Load Balancer (ALB). Target group health checks ensure zero-downtime routing to healthy backend EC2 instances.',
      specs: [
        ['Protocol:', 'HTTPS (443) → HTTP (80)'],
        ['Security:', 'Public SG (80/443 only)'],
        ['Resilience:', 'Multi-AZ Target Distribution']
      ]
    },
    nginx: {
      badge: 'COMPUTE LAYER // REVERSE PROXY',
      title: 'Ubuntu EC2 + Nginx Reverse Proxy',
      desc: 'Nginx acts as the high-performance reverse proxy, routing domain/path traffic to both a PM2-managed Next.js SaaS application and a WordPress PHP-FPM site on the same hardened server.',
      specs: [
        ['Routing:', 'Upstream PM2 :3000 & PHP-FPM'],
        ['Optimization:', 'Gzip, HTTP/2 & Static Caching'],
        ['Process Mgr:', 'PM2 + systemd auto-restart']
      ]
    },
    bastion: {
      badge: 'ACCESS LAYER // ZERO TRUST',
      title: 'Bastion Host & AWS SSM Session Manager',
      desc: 'Administrative access to private subnets is strictly gated through a hardened Bastion Host or keyless AWS SSM Session Manager with scoped IAM roles and audit logging.',
      specs: [
        ['Access:', 'Restricted IP SSH / Keyless SSM'],
        ['Auth:', 'IAM Roles & Least Privilege'],
        ['Audit:', 'Session Logs → CloudWatch']
      ]
    },
    rds: {
      badge: 'DATA LAYER // PRIVATE SUBNET',
      title: 'Amazon RDS MySQL (Private Isolation)',
      desc: 'Hosted strictly inside a private subnet with no public IP. Only the EC2 Security Group is permitted on port 3306, backed by automated snapshots and Point-in-Time Recovery (PITR).',
      specs: [
        ['Network:', 'Private Subnet Only (No IGW)'],
        ['Port Rule:', '3306 from App SG only'],
        ['Backup:', 'Automated Snapshots + PITR']
      ]
    },
    monitor: {
      badge: 'OBSERVABILITY // ALERTING',
      title: 'CloudWatch Metrics, Logs & SNS Alerts',
      desc: 'Real-time CPU, memory, ALB 5xx errors, and RDS storage metrics stream to CloudWatch. Threshold breaches immediately trigger SNS/SES notifications for rapid incident response.',
      specs: [
        ['Metrics:', 'EC2, ALB 5xx, RDS Connections'],
        ['Alerts:', 'SNS Topics & SES Email'],
        ['Automation:', 'Lambda Event Hooks']
      ]
    }
  };

  document.querySelectorAll('.arch-node').forEach((node) => {
    node.addEventListener('click', () => {
      document.querySelectorAll('.arch-node').forEach((n) => n.classList.remove('active'));
      node.classList.add('active');
      const data = archData[node.dataset.node];
      if (!data) return;
      document.getElementById('inspBadge').textContent = data.badge;
      document.getElementById('inspTitle').textContent = data.title;
      document.getElementById('inspDesc').textContent = data.desc;
      document.getElementById('inspSpecs').innerHTML = data.specs
        .map(([k, v]) => `<div><span>${k}</span> <strong>${v}</strong></div>`)
        .join('');
    });
  });

  // 11. Project Detail Modal
  const projectDetails = {
    multiapp: {
      tag: 'AWS ALB // NGINX REVERSE PROXY',
      title: 'Multi-App Hosting on Single EC2 Instance',
      summary: 'Simultaneously served a Next.js SaaS boilerplate and a WordPress site on one Ubuntu EC2 server behind an AWS Application Load Balancer.',
      challenge: 'Running two distinct runtimes (Node.js/Next.js and PHP/WordPress) cleanly on a single instance without port conflicts or broken routing.',
      steps: [
        'Configured Nginx server blocks with upstream reverse proxying to PM2 on localhost:3000 for Next.js.',
        'Configured PHP-FPM sockets and MySQL integration for WordPress under its dedicated route.',
        'Placed an AWS Application Load Balancer in front with custom health check paths and security group isolation.'
      ],
      tech: ['AWS EC2', 'AWS ALB', 'Nginx', 'PM2', 'Next.js', 'WordPress', 'Ubuntu']
    },
    twotier: {
      tag: 'AWS VPC // DISASTER RECOVERY',
      title: 'Two-Tier Custom VPC & RDS PITR Drill',
      summary: 'Built a production-grade network topology from scratch and verified recovery objectives through a live Point-in-Time Recovery restoration.',
      challenge: 'Ensuring the database remains completely unreachable from the public internet while allowing secure developer administration and rapid disaster recovery.',
      steps: [
        'Provisioned a custom VPC with public/private subnets, Internet Gateway, and scoped Route Tables.',
        'Deployed a Bastion Host for controlled SSH tunneling and provisioned isolated RDS user privileges for team members.',
        'Executed a full RDS Point-in-Time Recovery (PITR) drill to restore data to a specific timestamp before a simulated drop.'
      ],
      tech: ['AWS VPC', 'RDS MySQL', 'Bastion Host', 'PITR', 'Security Groups', 'IAM']
    },
    dockerai: {
      tag: 'DOCKER // SELF-HOSTED INFRASTRUCTURE',
      title: 'Containerized Local AI Stack & LAMP Deployments',
      summary: 'Orchestrated local LLM services using Docker alongside troubleshooting and deploying production PHP/MySQL e-commerce applications.',
      challenge: 'Managing multi-service container networking on limited hardware while maintaining clean database schemas and privilege boundaries.',
      steps: [
        'Containerized Ollama (Gemma & Phi-3 models) and AnythingLLM with persistent volumes and bridge networking.',
        'Deployed LAMP-based PHP/MySQL applications on Ubuntu, resolving SQL schema syntax constraints and user grants.',
        'Documented reproducible setup scripts and Linux troubleshooting runbooks.'
      ],
      tech: ['Docker', 'Ollama', 'AnythingLLM', 'Ubuntu', 'Apache2', 'MySQL', 'PHP']
    }
  };

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.project-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = projectDetails[btn.dataset.project];
      if (!p) return;
      document.getElementById('modalTag').textContent = p.tag;
      document.getElementById('modalTitle').textContent = p.title;
      document.getElementById('modalSummary').textContent = p.summary;
      document.getElementById('modalChallenge').textContent = p.challenge;
      document.getElementById('modalSteps').innerHTML = p.steps.map((s) => `<li>${s}</li>`).join('');
      document.getElementById('modalTech').innerHTML = p.tech.map((t) => `<span>${t}</span>`).join('');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
  }
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // 12. 3D Subtle Card Tilt
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // 13. Simulated Live Telemetry Chart & Nginx Logs
  const teleCanvas = document.getElementById('telemetryChart');
  const logFeed = document.getElementById('logFeed');
  if (teleCanvas) {
    const tctx = teleCanvas.getContext('2d');
    const cpuData = Array.from({ length: 40 }, () => 22 + Math.random() * 18);
    const rpsData = Array.from({ length: 40 }, () => 45 + Math.random() * 25);

    function renderTelemetry() {
      const w = teleCanvas.width = teleCanvas.clientWidth;
      const h = teleCanvas.height = 160;
      tctx.clearRect(0, 0, w, h);

      // Grid lines
      tctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      tctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        const y = (h / 4) * i;
        tctx.beginPath(); tctx.moveTo(0, y); tctx.lineTo(w, y); tctx.stroke();
      }

      const drawLine = (data, color, fill) => {
        tctx.beginPath();
        data.forEach((val, idx) => {
          const x = (idx / (data.length - 1)) * w;
          const y = h - (val / 100) * (h - 20) - 10;
          idx === 0 ? tctx.moveTo(x, y) : tctx.lineTo(x, y);
        });
        tctx.strokeStyle = color;
        tctx.lineWidth = 2.2;
        tctx.stroke();

        tctx.lineTo(w, h);
        tctx.lineTo(0, h);
        tctx.closePath();
        tctx.fillStyle = fill;
        tctx.fill();
      };

      drawLine(rpsData, '#06b6d4', 'rgba(6, 182, 212, 0.08)');
      drawLine(cpuData, '#10b981', 'rgba(16, 185, 129, 0.14)');
    }

    const routes = ['/api/health', '/index.html', '/css/style.css', '/js/script.js', '/aws/status', '/metrics'];
    setInterval(() => {
      const nextCpu = Math.max(12, Math.min(72, cpuData[cpuData.length - 1] + (Math.random() - 0.48) * 9));
      const nextRps = Math.max(25, Math.min(88, rpsData[rpsData.length - 1] + (Math.random() - 0.5) * 10));
      cpuData.shift(); cpuData.push(nextCpu);
      rpsData.shift(); rpsData.push(nextRps);
      renderTelemetry();

      document.getElementById('statCpu').textContent = `${nextCpu.toFixed(1)}%`;
      document.getElementById('statRps').textContent = `${Math.round(nextRps * 8)} rps`;
      document.getElementById('statLat').textContent = `${Math.round(12 + nextCpu * 0.25)} ms`;

      if (logFeed) {
        const route = routes[Math.floor(Math.random() * routes.length)];
        const status = Math.random() > 0.08 ? '200 OK' : '304 NOT MOD';
        const now = new Date().toTimeString().slice(0, 8);
        const entry = document.createElement('div');
        entry.className = `log-entry ${status.startsWith('3') ? 'warn' : ''}`;
        entry.textContent = `[${now}] GET ${route} — ${status} (${Math.round(9 + Math.random() * 14)}ms)`;
        logFeed.prepend(entry);
        while (logFeed.children.length > 6) logFeed.removeChild(logFeed.lastChild);
      }
    }, 1400);

    renderTelemetry();
    window.addEventListener('resize', renderTelemetry);
  }

  // 14. Contact Form & Copy Email
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn?.addEventListener('click', () => {
    const email = document.getElementById('emailText')?.textContent;
    if (email && navigator.clipboard) {
      navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard');
    }
  });

  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email.includes('@') || message.length < 6) {
      showToast('Please fill out all fields with a valid email.');
      return;
    }
    showToast(`Message received, ${name}! I'll respond shortly.`);
    contactForm.reset();
  });

  // 15. Footer Clock, Year & Back to Top
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const clockEl = document.getElementById('liveClock');
  function updateClock() {
    if (!clockEl) return;
    clockEl.textContent = new Date().toLocaleTimeString('en-IN', {
      hour12: false,
      timeZoneName: 'short'
    });
  }
  updateClock();
  setInterval(updateClock, 1000);

  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Helpers
  function showToast(msg) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span class="accent">●</span> <span>${escapeHtml(msg)}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }
});
