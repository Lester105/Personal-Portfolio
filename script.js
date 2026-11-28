/**
 * ==========================================================================
 * BRADFORD — Creative Technology & Editorial Systems Portfolio
 * Interactive Architecture & Micro-Interactions Controller
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initAmbientBackground();
  initNavigationTracking();
  initMobileDrawer();
  initExpertiseInteraction();
  initPrototypesInspector();
  initCaseStudyModals();
  initCopyActions();
  initContactForm();
  initCinematicGallery();
  initSoundtrackAutoplayer();
  initSpotifyPlayer();
});

/* ==========================================================================
   00. Animated Cinematic Atmosphere Background Canvas (Joji FTC + Dark Blue)
   ========================================================================== */
function initAmbientBackground() {
  const canvas = document.getElementById('ambientCanvas');
  if (!canvas) return; // replaced by #fxParticles (enhance.js)

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Scroll velocity tracking
  let currentScrollY = window.scrollY || window.pageYOffset;
  let targetScrollY = currentScrollY;
  let lastScrollY = currentScrollY;
  let scrollVelocity = 0;
  let smoothedVelocity = 0;

  window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY || window.pageYOffset;
  }, { passive: true });

  // 6 Atmospheric Light Leaks distributed across top, middle, and bottom of screen
  const orbs = [
    { x: 0.15, y: 0.18, baseRadius: 440, color: 'rgba(20, 48, 120, 0.44)', speed: 0.0006, angle: 0 },
    { x: 0.85, y: 0.32, baseRadius: 460, color: 'rgba(48, 85, 62, 0.32)', speed: 0.0005, angle: 1.8 },
    { x: 0.22, y: 0.58, baseRadius: 450, color: 'rgba(24, 60, 140, 0.36)', speed: 0.0007, angle: 3.5 },
    { x: 0.82, y: 0.76, baseRadius: 480, color: 'rgba(52, 95, 70, 0.30)', speed: 0.0005, angle: 4.8 },
    { x: 0.50, y: 0.46, baseRadius: 380, color: 'rgba(35, 80, 145, 0.28)', speed: 0.0006, angle: 2.4 },
    { x: 0.45, y: 0.88, baseRadius: 420, color: 'rgba(215, 230, 250, 0.06)', speed: 0.0004, angle: 5.2 }
  ];

  // Ethereal Dust Motes & Film Lighting Particles
  const particleCount = Math.min(Math.floor((window.innerWidth * window.innerHeight) / 22000), 65);
  const particles = [];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.6 + 0.6,
      alpha: Math.random() * 0.45 + 0.18,
      pulseSpeed: Math.random() * 0.018 + 0.008,
      pulseAngle: Math.random() * Math.PI * 2
    });
  }

  let animationFrameId;
  let time = 0;

  function render() {
    time += 1;

    // Smooth scroll interpolation & velocity calculation
    currentScrollY += (targetScrollY - currentScrollY) * 0.08;
    scrollVelocity = targetScrollY - lastScrollY;
    lastScrollY = targetScrollY;
    smoothedVelocity += (scrollVelocity - smoothedVelocity) * 0.1;

    // Deep Dark Midnight Base (#050811)
    ctx.fillStyle = '#050811';
    ctx.fillRect(0, 0, width, height);

    // 1. Subtle Horizon Grid Lines with subtle vertical drift
    const gridSpacing = 68;
    const scrollOffsetY = (currentScrollY * 0.18) % gridSpacing;
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(165, 195, 235, 0.022)';
    ctx.beginPath();
    for (let x = 0; x <= width; x += gridSpacing) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = -gridSpacing + scrollOffsetY; y <= height + gridSpacing; y += gridSpacing) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // 2. Render Atmospheric Light Leaks (Floating continuously across top, middle, and bottom)
    orbs.forEach((orb) => {
      orb.angle += orb.speed;
      const floatingX = (orb.x * width) + Math.cos(orb.angle) * 75;
      const floatingY = (orb.y * height) + Math.sin(orb.angle * 1.2) * 75 + Math.sin(time * 0.005 + orb.angle) * 30;
      const radius = orb.baseRadius + Math.sin(orb.angle * 1.4) * 45;

      const gradient = ctx.createRadialGradient(
        floatingX, floatingY, 0,
        floatingX, floatingY, Math.max(radius, 120)
      );
      gradient.addColorStop(0, orb.color);
      gradient.addColorStop(0.65, orb.color.replace(/[\d.]+\)$/, '0.08)'));
      gradient.addColorStop(1, 'rgba(5, 8, 17, 0)');

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(floatingX, floatingY, Math.max(radius, 120), 0, Math.PI * 2);
      ctx.fill();
    });

    // 3. Update & Draw Ambient Dust Motes & Constellation Filaments
    const connectionDistance = 110;
    const scrollPushY = smoothedVelocity * -0.25;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy + scrollPushY;
      p.pulseAngle += p.pulseSpeed;

      // Wrap around screen boundaries seamlessly
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      const currentAlpha = p.alpha + Math.sin(p.pulseAngle) * 0.12;

      // Draw particle node
      ctx.fillStyle = `rgba(190, 215, 245, ${Math.max(0.08, currentAlpha)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();

      // Connect nearby particles with subtle ethereal lines
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          const lineAlpha = (1 - dist / connectionDistance) * 0.14;
          ctx.strokeStyle = `rgba(160, 200, 240, ${lineAlpha})`;
          ctx.lineWidth = 0.65;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(render);
  }

  // Handle visibility changes to save battery / performance when tab is inactive
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrameId);
    } else {
      animationFrameId = requestAnimationFrame(render);
    }
  });

  animationFrameId = requestAnimationFrame(render);
}

/* ==========================================================================
   01. Preloader with Signature Monogram
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const loaderBar = document.getElementById('loaderBar');
  const loaderCount = document.getElementById('loaderCount');

  if (!preloader) return;

  let progress = 0;
  const fastLoad = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const interval = setInterval(() => {
    progress += fastLoad ? 100 : Math.floor(Math.random() * 16) + 10;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      if (loaderBar) loaderBar.style.width = '100%';
      if (loaderCount) loaderCount.textContent = '100%';

      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 200);
    } else {
      if (loaderBar) loaderBar.style.width = `${progress}%`;
      if (loaderCount) loaderCount.textContent = `${progress < 10 ? '0' : ''}${progress}%`;
    }
  }, 35);
}

/* ==========================================================================
   02. Navigation & Active Section Tracking
   ========================================================================== */
function initNavigationTracking() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-item');

  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -55% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   03. Mobile Fullscreen Drawer
   ========================================================================== */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('drawerClose');
  const links = document.querySelectorAll('.drawer-link');

  if (!toggleBtn || !drawer) return;

  function openDrawer() {
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openDrawer);

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });

  links.forEach((l) => {
    l.addEventListener('click', closeDrawer);
  });
}

/* ==========================================================================
   04. Expertise Interactive Hover & Active Rows
   ========================================================================== */
function initExpertiseInteraction() {
  const capabilityRows = document.querySelectorAll('.capability-row');
  if (!capabilityRows.length) return;

  capabilityRows.forEach((row) => {
    row.addEventListener('click', () => {
      capabilityRows.forEach((r) => r.classList.remove('active'));
      row.classList.add('active');
    });
  });
}

/* ==========================================================================
   05. Prototypes & Innovation Lab Viewer
   ========================================================================== */
function initPrototypesInspector() {
  const modules = document.querySelectorAll('.cinqo-module-card');
  const tagEl = document.getElementById('prototypeDetailTag');
  const titleEl = document.getElementById('prototypeDetailTitle');
  const descEl = document.getElementById('prototypeDetailDesc');
  const stackEl = document.getElementById('prototypeDetailStack');

  if (!modules.length) return;

  const prototypeData = {
    '1': {
      tag: 'PROTOTYPE 01 // OPERATIONAL TELEMETRY',
      title: 'IT Operations Dashboard',
      desc: 'Centralizes incident records, service requests, and SLA compliance telemetry into structured operational metrics to support continuous service improvement and data-driven resource planning.',
      stack: ['PowerShell Telemetry', 'SLA Governance', 'Executive Reporting', 'Incident Triage']
    },
    '2': {
      tag: 'PROTOTYPE 02 // HARDWARE & RESOURCE GOVERNANCE',
      title: 'Asset & Lifecycle Tracking',
      desc: 'Standardizes IT hardware asset inventory tracking, device provisioning status, warranty lifecycles, and governance protocols across organizational technology resources.',
      stack: ['Asset Inventory', 'Hardware Provisioning', 'Lifecycle Auditing', 'Deployment States']
    },
    '3': {
      tag: 'PROTOTYPE 03 // IDENTITY & ENDPOINT WORKFLOWS',
      title: 'User Onboarding & Offboarding Engine',
      desc: 'PowerShell and Power Automate workflows coordinating Microsoft Entra ID user provisioning, Microsoft 365 license assignment, and Microsoft Intune configuration baselines.',
      stack: ['Microsoft Entra ID', 'Microsoft Intune MDM', 'PowerShell Scripts', 'Power Automate']
    },
    '4': {
      tag: 'PROTOTYPE 04 // DATA TRANSFORMATION PIPELINES',
      title: 'Data & Reporting Pipelines',
      desc: 'Advanced Excel and Power Query data models transforming raw ticketing logs and service records into structured executive summaries, KPI trends, and SLA performance dashboards.',
      stack: ['Advanced Excel', 'Power Query ETL', 'Operational KPIs', 'Data Modeling']
    },
    '5': {
      tag: 'PROTOTYPE 05 // SYSTEMATIC RESOLUTION RUNBOOKS',
      title: 'Troubleshooting Runbooks & Knowledge Base',
      desc: 'Standardized Operating Procedures (SOPs), knowledge base documentation, and structured diagnostic workflows for rapid, repeatable, and consistent technical issue resolution.',
      stack: ['SOP Documentation', 'Knowledge Base', 'Root Cause Protocols', 'ITIL Foundations']
    }
  };

  modules.forEach((mod) => {
    mod.addEventListener('click', () => {
      modules.forEach((m) => m.classList.remove('active'));
      mod.classList.add('active');

      const id = mod.getAttribute('data-cinqo');
      const data = prototypeData[id];
      if (data && tagEl && titleEl && descEl && stackEl) {
        tagEl.textContent = data.tag;
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        stackEl.innerHTML = data.stack.map(s => `<span>${s}</span>`).join('');
      }
    });
  });
}

/* ==========================================================================
   06. Case Study Deep-Dive Interactive Modal
   ========================================================================== */
const caseStudyData = {
  malnutrition: {
    tag: 'PROJECT 01 // HEALTH INFORMATICS PLATFORM',
    title: 'Malnutrition Monitoring & Community Health Intelligence System',
    status: '1st Place \u2014 National Software Competition',
    inDev: false,
    before: 'Pediatric growth data was cross-referenced against WHO standards by hand in ledgers, which caused calculation delays for community health personnel.',
    after: 'Measurements are recorded once and the platform computes Weight-for-Age, Height-for-Age and Weight-for-Height indicators automatically, then visualizes nutritional status across community zones.',
    problem: 'Community health personnel needed an accurate, standardized way to calculate Weight-for-Age, Height-for-Age, and Weight-for-Height indicators. Manual ledger cross-referencing of pediatric growth data caused calculation delays.',
    solution: 'A full-stack platform with relational database modeling, automated World Health Organization (WHO) z-score growth calculations, and an administrative dashboard that visualizes nutritional status across community zones.',
    flow: [
      { t: 'Rural Health Unit Measurement Input', d: 'Health personnel record pediatric measurements at rural health units.' },
      { t: 'WHO Z-Score Algorithmic Curve Evaluation', d: 'Automated WHO growth-standard algorithms compute Weight-for-Age, Height-for-Age and Weight-for-Height indicators.' },
      { t: 'Automated Triage & Heatmap Dashboard', d: 'An administrative dashboard visualizes nutritional status across community zones to support timely interventions.' }
    ],
    tools: ['Relational Data Modeling', 'WHO Growth Standard Algorithms', 'Full-Stack Web Architecture'],
    impact: 'Replaces manual calculation with automated WHO growth-standard computation and streamlines reporting for rural health units, enabling timely health interventions.',
    results: [
      '1st Place, National Software Competition Award.',
      'Automated mathematical computation of WHO child growth standards.',
      'Streamlined reporting for rural health units.'
    ],
    role: 'Lead software developer on a national health informatics initiative.',
    contribution: 'Relational data modeling, implementation of the WHO growth-standard algorithms, and the full-stack web architecture behind the administrative dashboard.'
  },
  dashboard: {
    tag: 'PROJECT 02 // ITSM & OPERATIONAL REPORTING',
    title: 'IT Operations Dashboard',
    status: 'In development \u2014 prototype',
    inDev: true,
    before: 'Incident volumes, service requests, SLA compliance and endpoint status sat in disparate service-management and endpoint records, with no single clear view.',
    after: 'A centralized dashboard prototype that collects, transforms and structures recurring operational data into clear performance summaries.',
    problem: 'Support teams lacked a single, clear view of incident volumes, service requests, SLA compliance, and system status because service management records and endpoint data were disparate.',
    solution: 'A centralized monitoring dashboard prototype. PowerShell automation, Advanced Excel, and Power Query data modeling collect, transform, and structure recurring operational data into clear performance summaries.',
    flow: [
      { t: 'Incident & Service Request Records', d: 'Recurring incident, service request and endpoint availability records are the inputs.' },
      { t: 'Data Aggregation & PowerShell / Excel Processing', d: 'PowerShell automation, Advanced Excel and Power Query collect, transform and structure the data.' },
      { t: 'SLA Performance & Operations Dashboard', d: 'Structured results surface as SLA compliance and operational performance summaries.' }
    ],
    tools: ['PowerShell Automation', 'Advanced Excel & Power Query', 'IT Operations Metrics'],
    impact: 'Designed to support data-driven decision-making and resource planning by turning raw service records into actionable operational reports.',
    results: [
      'Status: in development. No production metrics have been published yet.',
      'Targeted capabilities: incident and service request queue tracking.',
      'Targeted capabilities: SLA compliance monitoring and performance reporting.'
    ],
    role: 'Designer and builder of the prototype.',
    contribution: 'Operational metrics design, PowerShell automation for data collection, and Excel / Power Query data modeling for reporting.'
  },
  lifecycle: {
    tag: 'PROJECT 03 // IT ASSET & IDENTITY MANAGEMENT',
    title: 'IT Asset, Service & User Management System',
    status: 'In development \u2014 prototype',
    inDev: true,
    before: 'Accounts, access and devices had to be coordinated for every onboarding and offboarding, while keeping security compliance and an accurate asset inventory.',
    after: 'A structured prototype that standardizes endpoint provisioning through Entra ID, Intune and PowerShell / Power Automate workflows, and keeps asset inventory records together.',
    problem: 'Timely provisioning of user accounts, system access, devices, and technology resources has to be coordinated during onboarding and offboarding while security compliance is maintained.',
    solution: 'A structured management prototype built on Microsoft 365, Microsoft Entra ID, Microsoft Intune, and PowerShell / Power Automate workflows to standardize device deployment and keep inventory tracking records accurate.',
    flow: [
      { t: 'Onboarding / Offboarding Coordination Request', d: 'A joiner or leaver request starts the coordination of accounts, access and devices.' },
      { t: 'Entra ID / M365 Account & Intune Policy Provisioning', d: 'Accounts and access are provisioned in Microsoft Entra ID and Microsoft 365, with Intune device policy, using PowerShell and Power Automate.' },
      { t: 'Device Allocation & Inventory Asset Logging', d: 'Devices are allocated and logged so the IT asset inventory stays accurate.' }
    ],
    tools: ['Microsoft Entra ID & M365', 'Microsoft Intune', 'PowerShell & Power Automate'],
    impact: 'Designed to standardize endpoint provisioning, coordinate access during onboarding and offboarding, and keep an accurate IT asset inventory under security compliance.',
    results: [
      'Status: in development. No production metrics have been published yet.',
      'Targeted capabilities: standardized endpoint device provisioning and configuration.',
      'Targeted capabilities: IT asset inventory and lifecycle tracking.'
    ],
    role: 'Designer and builder of the prototype.',
    contribution: 'Workflow design across Microsoft 365, Entra ID and Intune, plus PowerShell and Power Automate automation for provisioning and inventory records.'
  },
  thesis: {
    tag: 'PROJECT 04 // MACHINE LEARNING RESEARCH',
    title: 'Dialect-Acoustic ML Speech Recognition System',
    status: 'Undergraduate thesis \u2014 successfully defended',
    inDev: false,
    before: 'Speech recognition struggles in noisy acoustic environments and with regional phonetic characteristics and accents.',
    after: 'A noise-tolerant pipeline that extracts MFCC and spectral features from audio datasets and classifies phonemes with machine-learning models.',
    problem: 'Speech recognition struggles in noisy acoustic environments and with regional phonetic characteristics and accents.',
    solution: 'A noise-tolerant speech recognition pipeline: Mel-Frequency Cepstral Coefficients (MFCC) and spectral features extracted from audio datasets, backend data-processing pipelines, and machine learning classification models.',
    flow: [
      { t: 'Raw Audio Capture & Noise Filtering', d: 'Audio datasets are captured and filtered to reduce noise.' },
      { t: 'MFCC & Spectral Centroid Extraction', d: 'Mel-Frequency Cepstral Coefficients and spectral features are extracted from the audio.' },
      { t: 'High-Accuracy Phoneme Classification', d: 'Machine-learning classification models learn the acoustic phonemes.' }
    ],
    tools: ['Python & Librosa', 'Scikit-Learn Classifiers', 'Acoustic Feature Engineering'],
    impact: 'Applies machine learning and signal processing to voice recognition for regional accents, a research foundation for noise-tolerant speech systems.',
    results: [
      'Successfully defended the undergraduate thesis at Bicol University.',
      'Effective feature extraction and acoustic phoneme modeling.',
      'Applied machine learning and signal processing principles to a voice recognition challenge.'
    ],
    role: 'Undergraduate thesis researcher, B.S. Computer Science, Bicol University.',
    contribution: 'Acoustic feature engineering (MFCC and spectral features), classifier modeling with Scikit-Learn, and the backend data-processing pipelines.'
  }
};

function initCaseStudyModals() {
  const modal = document.getElementById('caseModal');
  const contentArea = document.getElementById('modalContentArea');
  const closeBtn = document.getElementById('modalCloseBtn');
  const openButtons = document.querySelectorAll('.btn-expand-blueprint');

  if (!modal || !contentArea) return;

  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'modalHeadline');
  let lastTrigger = null;
  let autoTimer = null;
  function stopAuto() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

  const block = (heading, body) => `
    <div class="modal-block">
      <h4>${heading}</h4>
      ${body}
    </div>`;

  function render(data) {
    const note = data.inDev
      ? 'This project is in development: After describes the intended design, not measured results.'
      : 'A descriptive comparison drawn from the project scope; no performance metrics are claimed.';

    contentArea.innerHTML = `
      <div class="modal-tag">${data.tag}</div>
      <h3 class="modal-headline" id="modalHeadline">${data.title}</h3>
      <p class="modal-status">${data.status}</p>
      ${block('BEFORE &amp; AFTER', `
        <div class="cs-toggle" role="group" aria-label="Compare before and after">
          <button type="button" class="is-active" data-state="before" aria-pressed="true">Before</button>
          <button type="button" data-state="after" aria-pressed="false">After</button>
        </div>
        <div class="cs-panels" data-state="before">
          <div class="cs-panel cs-before" aria-hidden="false"><span class="cs-label">Before</span><p>${data.before}</p></div>
          <div class="cs-panel cs-after" aria-hidden="true"><span class="cs-label">After</span><p>${data.after}</p></div>
        </div>
        <p class="cs-note">${note}</p>`)}
      ${block('BUSINESS CHALLENGE', `<p>${data.problem}</p>`)}
      ${block('TECHNICAL APPROACH', `<p>${data.solution}</p>`)}
      ${block('ARCHITECTURE &amp; WORKFLOW', `
        <ol class="cs-flow">
          ${data.flow.map((s, i) => `<li><button type="button" class="cs-step${i === 0 ? ' is-active' : ''}" data-i="${i}" aria-pressed="${i === 0}"><span class="cs-step-n">0${i + 1}</span><span class="cs-step-t">${s.t}</span></button></li>`).join('')}
        </ol>
        <div class="cs-step-detail" aria-live="polite"><p>${data.flow[0].d}</p></div>`)}
      ${block('TOOLS USED', `<div class="modal-tools">${data.tools.map((t) => `<span>${t}</span>`).join('')}</div>`)}
      ${block('OUTCOME', `<p>${data.impact}</p>`)}
      ${block(data.inDev ? 'STATUS &amp; TARGETS' : 'MEASURABLE IMPACT', `<ul class="modal-results">${data.results.map((r) => `<li>${r}</li>`).join('')}</ul>`)}
      <details class="cs-more">
        <summary>Technical contribution</summary>
        <div class="cs-more-body">
          <p class="cs-role"><strong>Role.</strong> ${data.role}</p>
          <p class="cs-role"><strong>Contribution.</strong> ${data.contribution}</p>
        </div>
      </details>
    `;

    // Before / After comparison
    const panels = contentArea.querySelector('.cs-panels');
    contentArea.querySelectorAll('.cs-toggle button').forEach((b) => {
      b.addEventListener('click', () => {
        const state = b.getAttribute('data-state');
        panels.setAttribute('data-state', state);
        contentArea.querySelectorAll('.cs-toggle button').forEach((x) => {
          const on = x === b;
          x.classList.toggle('is-active', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        panels.querySelector('.cs-before').setAttribute('aria-hidden', state === 'before' ? 'false' : 'true');
        panels.querySelector('.cs-after').setAttribute('aria-hidden', state === 'after' ? 'false' : 'true');
      });
    });

    // Interactive workflow diagram
    const detail = contentArea.querySelector('.cs-step-detail p');
    const stepBtns = Array.from(contentArea.querySelectorAll('.cs-step'));
    const showStep = (i) => {
      stepBtns.forEach((x, k) => {
        const on = k === i;
        x.classList.toggle('is-active', on);
        x.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      detail.textContent = data.flow[i].d;
      detail.style.animation = 'none';
      void detail.offsetWidth;
      detail.style.animation = '';
    };
    stepBtns.forEach((b) => {
      b.addEventListener('click', () => { stopAuto(); showStep(Number(b.getAttribute('data-i'))); });
    });
    // the workflow walks itself through once (skipped for reduced motion; any click stops it)
    stopAuto();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && stepBtns.length > 1) {
      let n = 0;
      autoTimer = setInterval(() => {
        n += 1;
        if (n >= stepBtns.length) { stopAuto(); return; }
        showStep(n);
      }, 2200);
    }
  }

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = caseStudyData[btn.getAttribute('data-project')];
      if (!data) return;
      lastTrigger = btn;
      render(data);

      const card = modal.querySelector('.case-modal-card');
      if (card) card.scrollTop = 0;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    });
  });

  function closeModal() {
    stopAuto();
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastTrigger) lastTrigger.focus();
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    // keep keyboard focus inside the dialog
    const focusable = Array.from(modal.querySelectorAll('button, summary, a[href], [tabindex]:not([tabindex="-1"])'))
      .filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
}

/* ==========================================================================
   07. Clipboard Actions & Toast Feedback
   ========================================================================== */
function initCopyActions() {
  const copyButtons = document.querySelectorAll('[data-copy]');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const val = btn.getAttribute('data-copy');
      if (!val) return;

      copyToClipboard(val, `Copied "${val}" to clipboard!`);
    });
  });
}

function copyToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg);
    }).catch(() => {
      fallbackCopy(text, successMsg);
    });
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (e) {
    showToast('Copied to clipboard');
  }
  document.body.removeChild(ta);
}

function showToast(message) {
  const container = document.getElementById('toastStack');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = `[ ${message} ]`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(6px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 250);
  }, 2600);
}

/* ==========================================================================
   08. Contact Form Dispatcher
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('formSubmitBtn');
  const feedback = document.getElementById('formFeedback');

  if (!form || !submitBtn || !feedback) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const subject = document.getElementById('senderSubject').value.trim();
    const message = document.getElementById('senderMsg').value.trim();

    if (!name || !email || !subject || !message) {
      feedback.className = 'form-feedback-pill error';
      feedback.textContent = 'Please populate all transmission fields.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>TRANSMITTING MESSAGE...</span>`;
    feedback.className = 'form-feedback-pill hidden';
    feedback.textContent = '';

    try {
      const response = await fetch('https://formsubmit.co/ajax/bradfordbonto1@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name,
          email: email,
          _subject: `[Executive Portfolio Inquiry] ${subject}`,
          message: message,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && (data.success === 'true' || data.success === true)) {
        feedback.className = 'form-feedback-pill success';
        feedback.textContent = 'Transmission delivered directly to Bradford. Thank you!';
        showToast('Message sent successfully!');
        form.reset();
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      console.error('Direct message error:', err);
      feedback.className = 'form-feedback-pill error';
      feedback.textContent = 'The form service could not confirm delivery. Opening your email app so you can send it directly...';
      showToast('Opening default email fallback...');

      const mailtoUrl = `mailto:bradfordbonto1@gmail.com?subject=${encodeURIComponent(`[Executive Inquiry] ${subject}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${message}`)}`;
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 700);
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <span>TRANSMIT MESSAGE</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:15px;height:15px;">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
        </svg>
      `;
    }
  });
}

/* ==========================================================================
   09. Cinematic Visual Gallery & Lightbox (No Captions, Pure Film Photography)
   ========================================================================== */
function initCinematicGallery() {
  const cards = document.querySelectorAll('.film-still-card, .insta-card');
  const lightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxCloseBtn');

  if (!cards.length || !lightbox || !lightboxImg) return;

  function openLightbox(photoSrc) {
    lightboxImg.src = photoSrc;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const photoSrc = card.getAttribute('data-photo') || card.querySelector('img')?.getAttribute('src');
      if (photoSrc) {
        openLightbox(photoSrc);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
}



/* ==========================================================================
   10. Spotify Soundtrack Engine (Spotify iFrame API)
   - Plays real Spotify tracks from the preset list, one song at a time.
   - Auto-advances to the next song (and next preset) when a song ends, looping.
   - Browsers block sound until the visitor interacts, so playback starts on the
     first click / tap / key press anywhere on the page.
   ========================================================================== */
const CURATED_PLAYLIST = [
  { name: 'The Neighbourhood', tracks: [
    { title: 'The Neighbourhood • Sweater Weather', id: '2QjOHCTQ1Jl3zawyYOpxh6' },
    { title: 'The Neighbourhood • Reflections', id: '2xql0pid3EUwW38AsywxhV' },
    { title: 'The Neighbourhood • Softcore', id: '2K7xn816oNHJZ0aVqdQsha' }
  ] },
  { name: 'The Smiths', tracks: [
    { title: 'The Smiths • There Is a Light That Never Goes Out', id: '0WQiDwKJclirSYG9v5tayI' },
    { title: "The Smiths • Heaven Knows I'm Miserable Now", id: '1xaTREM89RbIxkcjlpf4Uw' },
    { title: 'The Smiths • Back to the Old House', id: '6LUGvXEAK8WxIBYK43uoTb' }
  ] },
  { name: 'Joji', tracks: [
    { title: 'Joji • SLOW DANCING IN THE DARK', id: '6rY5FAWxCdAGllYEOZMbjW' },
    { title: 'Joji • Glimpse of Us', id: '2mlNgAeIBnL78ZriXgrRHz' },
    { title: 'Joji • Back Home', id: '40oYjPdjvFBCZH1Smsk46H' }
  ] },
  { name: 'Panic! At The Disco', tracks: [
    { title: 'Panic! At The Disco • High Hopes', id: '1rqqCSm0Qe4I9rUvWncaom' },
    { title: 'Panic! At The Disco • House of Memories', id: '2DgdHcjWmO3qd50RzuBLgZ' },
    { title: 'Panic! At The Disco • I Write Sins Not Tragedies', id: '5cY8y2XgOfkAh4kSWLFKkz' }
  ] },
  { name: "If You're Not The One", tracks: [
    { title: "Daniel Bedingfield • If You're Not The One", id: '7HhKuJbtiNbZsEDLNQvOnH' }
  ] }
];

// Flat queue of every song, remembering which preset it belongs to
const TRACK_QUEUE = [];
CURATED_PLAYLIST.forEach((preset, presetIndex) => {
  preset.tracks.forEach((t) => TRACK_QUEUE.push({ ...t, presetIndex, uri: `spotify:track:${t.id}` }));
});

// Set to false to keep the soundtrack OFF until the visitor presses play.
const AUTOPLAY_ON_FIRST_INTERACTION = true;

// Start on "SLOW DANCING IN THE DARK" (Joji) instead of the first track in the queue.
let currentTrackIndex = Math.max(0, TRACK_QUEUE.findIndex((t) => t.id === '6rY5FAWxCdAGllYEOZMbjW'));
let siteSoundtrackEngine = null;

function initSoundtrackAutoplayer() {
  const dock = document.getElementById('floatingAudioDock');
  const dockTrigger = document.getElementById('audioDockTrigger');
  const playSvg = document.getElementById('dockPlaySvg');
  const pauseSvg = document.getElementById('dockPauseSvg');
  const statusLabel = document.getElementById('dockStatusLabel');
  const trackName = document.getElementById('dockTrackName');
  const presetBtns = document.querySelectorAll('.preset-track-btn');
  const embedEl = document.getElementById('spotifyEmbedFrame');

  if (!dock || !embedEl) return;

  let controller = null;
  let isPlaying = false;
  let userManuallyPaused = false;
  let wantsPlay = false;
  let lastPosition = 0;
  let lastDuration = 0;
  let advancing = false;

  function renderState() {
    const track = TRACK_QUEUE[currentTrackIndex];
    dock.classList.toggle('is-playing', isPlaying);
    if (playSvg) playSvg.style.display = isPlaying ? 'none' : 'block';
    if (pauseSvg) pauseSvg.style.display = isPlaying ? 'block' : 'none';
    if (trackName) trackName.textContent = track.title;
    if (statusLabel) {
      statusLabel.textContent = isPlaying ? 'NOW PLAYING' : (userManuallyPaused ? 'PAUSED (CLICK TO PLAY)' : (AUTOPLAY_ON_FIRST_INTERACTION ? 'TAP ANYWHERE TO PLAY' : 'SOUND OFF (CLICK TO PLAY)'));
    }
    presetBtns.forEach((btn, i) => btn.classList.toggle('active', i === track.presetIndex));
  }

  function playNow() {
    if (!controller) { wantsPlay = true; return; }
    controller.play();
  }

  function loadTrack(index, autoPlay = true) {
    currentTrackIndex = ((index % TRACK_QUEUE.length) + TRACK_QUEUE.length) % TRACK_QUEUE.length;
    lastPosition = 0;
    lastDuration = 0;
    renderState();
    wantsPlay = autoPlay;
    if (!controller) return;
    controller.loadUri(TRACK_QUEUE[currentTrackIndex].uri);
    if (autoPlay) {
      setTimeout(() => controller && controller.play(), 800);
      setTimeout(() => controller && !isPlaying && wantsPlay && !userManuallyPaused && controller.play(), 2500);
    }
  }

  function playNextSong() {
    if (advancing) return;
    advancing = true;
    loadTrack(currentTrackIndex + 1, !userManuallyPaused);
    setTimeout(() => { advancing = false; }, 3000);
  }

  function toggleAudio() {
    if (!controller) { wantsPlay = true; userManuallyPaused = false; return; }
    if (isPlaying) {
      userManuallyPaused = true;
      controller.pause();
    } else {
      userManuallyPaused = false;
      controller.play();
    }
  }

  window.onSpotifyIframeApiReady = (IFrameAPI) => {
    IFrameAPI.createController(
      embedEl,
      { uri: TRACK_QUEUE[currentTrackIndex].uri, width: '100%', height: 352, theme: 0 },
      (ctrl) => {
        controller = ctrl;
        // Spotify creates the iframe with loading="lazy"; far below the fold it would never load.
        const embedFrame = document.querySelector('#music iframe');
        if (embedFrame) embedFrame.setAttribute('loading', 'eager');
        ctrl.addListener('ready', () => {
          if (wantsPlay && !userManuallyPaused) ctrl.play();
        });
        ctrl.addListener('playback_update', (e) => {
          const d = e.data || {};
          isPlaying = d.isPaused === false;
          if (isPlaying) removeGestureListeners();

          const pos = d.position || 0;
          const dur = d.duration || 0;
          // Song finished: position reached the end, or reset to 0 right after being near the end
          const nearEnd = lastDuration > 0 && lastPosition >= lastDuration - 2500;
          const finished = (dur > 0 && pos >= dur - 800) || (nearEnd && d.isPaused && pos < 1500);
          if (dur > 0) { lastPosition = pos; lastDuration = dur; }
          if (finished && !userManuallyPaused) playNextSong();

          renderState();
        });
      }
    );
  };

  const apiScript = document.createElement('script');
  apiScript.src = 'https://open.spotify.com/embed/iframe-api/v1';
  apiScript.async = true;
  document.body.appendChild(apiScript);

  // Preset buttons jump to the first song of that preset
  presetBtns.forEach((btn, presetIdx) => {
    btn.addEventListener('click', () => {
      userManuallyPaused = false;
      const first = TRACK_QUEUE.findIndex((t) => t.presetIndex === presetIdx);
      loadTrack(first, true);
    });
  });

  if (dockTrigger) {
    dockTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      toggleAudio();
    });
    dockTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAudio();
      }
    });
  }

  // Autoplay on the first real user gesture (the only thing browsers allow).
  const gestureEvents = ['pointerdown', 'touchend', 'keydown'];
  function removeGestureListeners() {
    gestureEvents.forEach((evt) => document.removeEventListener(evt, onFirstGesture, true));
  }
  function onFirstGesture(e) {
    const t = e.target;
    const onControls = t && t.closest && (t.closest('#floatingAudioDock') || t.closest('.preset-track-btn'));
    if (onControls || userManuallyPaused || isPlaying) { removeGestureListeners(); return; }
    playNow();
  }
  if (AUTOPLAY_ON_FIRST_INTERACTION) {
    gestureEvents.forEach((evt) => document.addEventListener(evt, onFirstGesture, true));
  }

  renderState();

  siteSoundtrackEngine = {
    start: playNow,
    toggle: toggleAudio,
    next: playNextSong,
    loadTrack: loadTrack,
    isPlaying: () => isPlaying
  };
}

/* ==========================================================================
   11. Spotify Playlist Section Initializer
   ========================================================================== */
function initSpotifyPlayer() {
  // Handled in initSoundtrackAutoplayer()
}
