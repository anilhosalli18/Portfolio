/**
 * ANIL H — FULL-STACK ENGINEER PORTFOLIO INTERACTION ENGINE
 * Features: Background Particle Canvas, Interactive CLI Terminal,
 * Project/Skills Filter, ScrollSpy, 1-Click Copy Toast, Modal Systems
 */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initTypewriter();
  initNavScrollspy();
  initMobileNav();
  initFilters();
  initTerminal();
  initModals();
  initCopyActions();
  initContactForm();
});

/* ==========================================================================
   1. AMBIENT PARTICLE NETWORK CANVAS
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 28 : 55;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = (Math.random() - 0.5) * 0.45;
      this.radius = Math.random() * 1.5 + 0.8;
      this.color = Math.random() > 0.3 ? 'rgba(95, 216, 232, ' : 'rgba(255, 178, 56, ';
      this.alpha = Math.random() * 0.4 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(95, 216, 232, ${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  // Check if reduced motion is preferred
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReduced) {
    animate();
  }
}

/* ==========================================================================
   2. HERO TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
  const roleEl = document.getElementById('typewriter-text');
  if (!roleEl) return;

  const phrases = [
    "Full-Stack Engineer",
    "Java & Spring Boot Specialist",
    "React.js & Cloud Architect",
    "REST API & Database Designer",
    "AI & Computer Vision Developer"
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      roleEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      roleEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 1800; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before new phrase
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   3. SCROLLSPY & STICKY NAVBAR
   ========================================================================== */
function initNavScrollspy() {
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav-center a, .mobile-nav-links a');
  const sections = document.querySelectorAll('section[id], header[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Sticky nav backdrop
    if (scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Scrollspy active links
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      const secId = sec.getAttribute('id');

      if (scrollY >= secTop && scrollY < secTop + secHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${secId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });
}

/* ==========================================================================
   4. MOBILE DRAWER NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const toggleBtn = document.getElementById('nav-toggle-btn');
  const drawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    drawer.classList.toggle('open');
    const isOpen = drawer.classList.contains('open');
    toggleBtn.innerHTML = isOpen ? '✕' : '☰';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.innerHTML = '☰';
    });
  });
}

/* ==========================================================================
   5. PROJECT & SKILLS LIVE FILTERS
   ========================================================================== */
function initFilters() {
  // Project Filter
  const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card-new');

  projectFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      projectFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const category = card.dataset.category || '';
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'grid';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transition = 'opacity 0.3s ease';
          }, 10);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Skills Category Filter
  const skillFilterBtns = document.querySelectorAll('.skills-filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  skillFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      skillFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.skillCat;

      skillCards.forEach(card => {
        const cat = card.dataset.cat;
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transition = 'opacity 0.3s ease';
          }, 10);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   6. INTERACTIVE CLI TERMINAL (Ctrl + K / Command Palette)
   ========================================================================== */
function initTerminal() {
  const backdrop = document.getElementById('terminal-modal');
  const triggerBtns = document.querySelectorAll('.open-terminal-btn');
  const closeBtn = document.getElementById('terminal-close-btn');
  const termInput = document.getElementById('term-cmd-input');
  const termOutput = document.getElementById('terminal-output');
  const cmdPills = document.querySelectorAll('.term-cmd-pill');

  if (!backdrop || !termInput) return;

  function openTerminal() {
    backdrop.classList.add('open');
    termInput.focus();
  }

  function closeTerminal() {
    backdrop.classList.remove('open');
  }

  triggerBtns.forEach(btn => btn.addEventListener('click', openTerminal));
  if (closeBtn) closeBtn.addEventListener('click', closeTerminal);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeTerminal();
  });

  // Keyboard shortcut: Ctrl+K or Cmd+K or Backquote (`)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('open')) {
        closeTerminal();
      } else {
        openTerminal();
      }
    }
    if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      closeTerminal();
    }
  });

  // CLI Command processor
  const commands = {
    help: () => `Available commands:
  <span style="color:var(--cyan)">about</span>       - Print Anil's profile and background
  <span style="color:var(--cyan)">skills</span>      - List technical stack & tools
  <span style="color:var(--cyan)">projects</span>    - Browse key shipped engineering projects
  <span style="color:var(--cyan)">education</span>   - View degree, CGPA, and institutions
  <span style="color:var(--cyan)">contact</span>     - Display phone, email, and social links
  <span style="color:var(--cyan)">hire</span>        - Fast-track email recruitment inquiry
  <span style="color:var(--cyan)">resume</span>      - Open interactive resume viewer
  <span style="color:var(--cyan)">clear</span>       - Wipe terminal screen`,

    about: () => `Anil H — Full-Stack Engineer based in Bengaluru, Karnataka, IN.
Passionate about building production-ready web platforms with Java, Spring Boot, React, and MySQL, with AI/Computer Vision expertise.
CGPA: 8.34 (CSE) · 5+ Shipped Projects · 92.58% Peak Emotion Recognition Model Accuracy.`,

    skills: () => `Languages:       Java, Python, C, C++, SQL
Frameworks:      Spring Boot, React.js, Redux Toolkit, Flask, Pandas, TensorFlow
APIs & Auth:     RESTful APIs, Spring Security, JWT, Razorpay HMAC-SHA256
Databases:       MySQL, MongoDB, SQLite
Dev & Tools:     Git, GitHub, Postman, VS Code, Linux`,

    projects: () => `1. B-MART           - Full-Stack E-Commerce (React 18 + Spring Boot + Razorpay)
2. Employee Mgmt    - Full-Stack CRUD & RBAC (https://ems-frontend-gjok.onrender.com)
3. Emotion AI       - Multimodal FER2013 + DREAMER (https://multimodal-emotion-recognition-fer2013.onrender.com)
4. Face Attendance  - Computer Vision Stream (https://ai-face-attendance-1k4q.onrender.com)
5. PDF RAG Chatbot  - Vector Search & LLM Engine (https://pdf-rag-chatbot-g53vwekltbrys3cknewxth.streamlit.app/)
6. Online Code IDE  - In-browser Code Execution Engine (MERN Stack)`,

    education: () => `B.E. Computer Science & Engineering (Graduated)
Yenepoya Institute of Technology, Moodbidri, Mangaluru
CGPA: 8.34 / 10.0`,

    contact: () => `Email:    anilhosalli800@gmail.com
Phone:    +91 8431811670
Location: Bengaluru, Karnataka, IN
GitHub:   https://github.com/anilhosalli18
LinkedIn: https://www.linkedin.com/in/anilhosalli18/`,

    hire: () => {
      window.location.href = "mailto:anilhosalli800@gmail.com?subject=Opportunity%20for%20Anil%20H";
      return `<span style="color:var(--emerald)">Launching mail client to reach Anil directly...</span>`;
    },

    resume: () => {
      closeTerminal();
      const resumeModal = document.getElementById('resume-modal');
      if (resumeModal) resumeModal.classList.add('open');
      return "Opened Resume Viewer.";
    },

    clear: () => {
      termOutput.innerHTML = '';
      return '';
    },

    sudo: () => `<span style="color:var(--amber)">Permission granted: Anil is available for immediate hire!</span>`
  };

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    // Append user input
    const commandLog = document.createElement('div');
    commandLog.innerHTML = `<span style="color:var(--amber)">anil@portfolio:~$</span> ${escapeHTML(rawCmd)}`;
    termOutput.appendChild(commandLog);

    const responseDiv = document.createElement('div');
    responseDiv.style.marginBottom = '12px';

    if (commands[cmd]) {
      const output = commands[cmd]();
      if (output) {
        responseDiv.innerHTML = output.replace(/\n/g, '<br>');
        termOutput.appendChild(responseDiv);
      }
    } else {
      responseDiv.innerHTML = `<span style="color:#ff5f56">Command not found: '${escapeHTML(cmd)}'. Type <strong style="color:var(--cyan)">help</strong> for available commands.</span>`;
      termOutput.appendChild(responseDiv);
    }

    termInput.value = '';
    const body = backdrop.querySelector('.terminal-body');
    body.scrollTop = body.scrollHeight;
  }

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      executeCommand(termInput.value);
    }
  });

  cmdPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const cmd = pill.dataset.cmd;
      termInput.value = cmd;
      executeCommand(cmd);
    });
  });
}

function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

/* ==========================================================================
   7. MODALS (Resume Quick View & Project Details)
   ========================================================================== */
function initModals() {
  const resumeModal = document.getElementById('resume-modal');
  const openResumeBtns = document.querySelectorAll('.open-resume-btn');
  const closeResumeBtn = document.getElementById('resume-close-btn');

  openResumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (resumeModal) resumeModal.classList.add('open');
    });
  });

  if (closeResumeBtn && resumeModal) {
    closeResumeBtn.addEventListener('click', () => {
      resumeModal.classList.remove('open');
    });
  }

  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) {
        resumeModal.classList.remove('open');
      }
    });
  }

  // Print button inside resume modal
  const printBtn = document.getElementById('print-resume-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ==========================================================================
   8. 1-CLICK COPY TO CLIPBOARD
   ========================================================================== */
function initCopyActions() {
  const copyElements = document.querySelectorAll('.copy-trigger');
  const toast = document.getElementById('toast-box');
  const toastMsg = document.getElementById('toast-msg');

  function showToast(text) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = text;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  copyElements.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = el.dataset.copyText || el.innerText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: "${textToCopy}"`);
        }).catch(() => {
          fallbackCopy(textToCopy);
        });
      } else {
        fallbackCopy(textToCopy);
      }
    });
  });

  function fallbackCopy(text) {
    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast(`Copied to clipboard: "${text}"`);
  }
}

/* ==========================================================================
   9. INTERACTIVE CONTACT FORM
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const message = document.getElementById('c-message').value.trim();

    if (!name || !email || !message) {
      alert("Please complete all fields before sending.");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = "Sending Message...";
    submitBtn.disabled = true;

    // Simulate sending email via mailto redirect fallback
    setTimeout(() => {
      const mailtoUrl = `mailto:anilhosalli800@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom:%20${encodeURIComponent(name)}%20(${encodeURIComponent(email)})`;
      window.location.href = mailtoUrl;

      submitBtn.innerHTML = "✓ Message Prepared!";
      submitBtn.style.background = "var(--emerald)";
      submitBtn.style.color = "var(--bg-darker)";

      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = "";
        submitBtn.style.color = "";
        form.reset();
      }, 3000);
    }, 600);
  });
}
