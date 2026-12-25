/**
 * Beyond the Interface — Tanya Shree S
 * Pure Vanilla JavaScript (ES6+), Zero Dependencies, GitHub Pages Ready.
 */

(function () {
  'use strict';

  // Ensure initial page load & browser refresh start at top (y = 0) unless an explicit hash is requested
  if ('scrollRestoration' in history && !window.location.hash) {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }

  window.addEventListener('load', () => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  });

  // ==========================================================================
  // 0. Asset & Link Configuration (Easy Replacement Mapping)
  // ==========================================================================
  const ASSET_MAP = {
    email: 'tanyashreesm@gmail.com',
    resumePath: 'assets/resume/Tanya_Shree_S_Resume.pdf',
    resumeReady: false, // Set to true once Tanya_Shree_S_Resume.pdf is placed in assets/resume/
    repositories: {
      GITHUB_GUILD_URL: '',      // Add Guild GitHub URL here when ready
      GITHUB_ONCOPULSE_URL: '',  // Add OncoPulse GitHub URL here when ready
      GITHUB_CATCHUP_URL: ''     // Add CatchUp GitHub URL here when ready
    }
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ==========================================================================
  // 1. Toast Notifications & Email Copy Interaction
  // ==========================================================================
  const toastContainer = document.getElementById('toastContainer');

  function showToast(message) {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.textContent = message;
    toastContainer.appendChild(toast);

    void toast.offsetWidth;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 280);
    }, 2600);
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg);
      }).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'absolute';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (err) {
      showToast(`Copy unavailable — ${text}`);
    }
    document.body.removeChild(textarea);
  }

  const btnCopyEmail = document.getElementById('btnCopyEmail');
  if (btnCopyEmail) {
    btnCopyEmail.addEventListener('click', () => {
      copyToClipboard(ASSET_MAP.email, `Copied ${ASSET_MAP.email} to clipboard.`);
    });
  }

  // Resume trigger (avoids broken 404 link until PDF is supplied)
  const btnResumeTrigger = document.getElementById('btnResumeTrigger');
  if (btnResumeTrigger) {
    btnResumeTrigger.addEventListener('click', () => {
      if (ASSET_MAP.resumeReady) {
        window.open(ASSET_MAP.resumePath, '_blank', 'noopener,noreferrer');
      } else {
        showToast('Resume PDF slot prepared at assets/resume/Tanya_Shree_S_Resume.pdf.');
      }
    });
  }

  // ==========================================================================
  // 2. Navigation, Mobile Overlay & Header Polarity
  // ==========================================================================
  const siteHeader = document.getElementById('siteHeader');
  const navItems = document.querySelectorAll('.nav-item');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNavOverlay = document.getElementById('mobileNavOverlay');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileMenu() {
    if (!mobileNavOverlay || !mobileMenuToggle) return;
    mobileNavOverlay.classList.add('is-open');
    mobileNavOverlay.setAttribute('aria-hidden', 'false');
    mobileMenuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (mobileMenuClose) mobileMenuClose.focus();
  }

  function closeMobileMenu() {
    if (!mobileNavOverlay || !mobileMenuToggle) return;
    mobileNavOverlay.classList.remove('is-open');
    mobileNavOverlay.setAttribute('aria-hidden', 'true');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (mobileMenuToggle) mobileMenuToggle.addEventListener('click', openMobileMenu);
  if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);
  mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNavOverlay && mobileNavOverlay.classList.contains('is-open')) {
      closeMobileMenu();
      if (mobileMenuToggle) mobileMenuToggle.focus();
    }
  });

  // ==========================================================================
  // 3. Scroll Observation, Progress Bar & Text/Section Reveals
  // ==========================================================================
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const chapterIndicator = document.getElementById('chapterIndicator');
  const chapterNumEl = document.getElementById('chapterNum');
  const chapterLabelEl = document.getElementById('chapterLabel');
  const chapterTrackFill = document.getElementById('chapterTrackFill');
  const chapterActiveDot = document.getElementById('chapterActiveDot');
  const chapterSections = document.querySelectorAll('section[data-chapter]');
  const themedSections = document.querySelectorAll('section[data-theme-section]');
  const navSections = ['about', 'expertise', 'work', 'lab', 'contact'];

  const chapterTitleMap = {
    '01': 'THE INTRODUCTION',
    '02': 'THE PHILOSOPHY',
    '03': 'EXPERTISE',
    '04': 'SELECTED WORK',
    '05': 'THE BUILD LOOP',
    '06': 'INTERACTIVE LAB',
    '07': 'EXPERIENCE',
    '08': 'CONTACT'
  };

  let currentActiveChapter = '01';

  function updateScrollState() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${progress}%`;
    }

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollTop > 40);

      let currentTheme = 'dark';
      themedSections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 72 && rect.bottom > 72) {
          currentTheme = sec.getAttribute('data-theme-section') || 'dark';
        }
      });
      siteHeader.classList.toggle('on-light', currentTheme === 'light');
    }

    // Chapter indicator update (reliable forwards & backwards)
    let activeChapterNum = '01';
    chapterSections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45 && rect.bottom > 80) {
        activeChapterNum = sec.getAttribute('data-chapter') || '01';
      }
    });

    currentActiveChapter = activeChapterNum;
    const pct = ((parseInt(activeChapterNum, 10) || 1) / 8) * 100;

    if (chapterNumEl) chapterNumEl.textContent = activeChapterNum;
    if (chapterLabelEl) chapterLabelEl.textContent = chapterTitleMap[activeChapterNum] || 'THE INTRODUCTION';
    if (chapterTrackFill) chapterTrackFill.style.height = `${pct}%`;
    if (chapterActiveDot) chapterActiveDot.style.top = `${pct}%`;

    // Active nav link highlight
    let activeId = '';
    navSections.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= 100) {
          activeId = id;
        }
      }
    });

    navItems.forEach(item => {
      const target = item.getAttribute('data-section');
      item.classList.toggle('active', target === activeId);
    });
  }

  if (chapterIndicator) {
    chapterIndicator.addEventListener('click', () => {
      const nextNum = (parseInt(currentActiveChapter, 10) % 8) + 1;
      const targetEl = document.querySelector(`section[data-chapter="0${nextNum}"]`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        updateScrollState();
        updateWorkJourneyOnScroll();
        updateBuildLoopOnScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  // Reveal animations via IntersectionObserver
  const revealTargets = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => revealObserver.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-visible'));
  }

  // ==========================================================================
  // 4. Restrained Desktop Cursor & Magnetic Buttons
  // ==========================================================================
  const customCursor = document.getElementById('customCursor');

  if (isFinePointer && !prefersReducedMotion && customCursor) {
    const dot = customCursor.querySelector('.cursor-dot');
    const ring = customCursor.querySelector('.cursor-ring');
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let cursorVisible = false;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!cursorVisible) {
        cursorVisible = true;
        customCursor.classList.add('is-active');
      }
      if (dot) {
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursorVisible = false;
      customCursor.classList.remove('is-active');
    });

    function animateCursorRing() {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      if (ring) {
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
      }
      window.requestAnimationFrame(animateCursorRing);
    }
    window.requestAnimationFrame(animateCursorRing);

    document.addEventListener('mouseover', (e) => {
      const interactive = e.target.closest('a, button, select, input');
      customCursor.classList.toggle('is-hovering', Boolean(interactive));
    });

    // Subtle bounded magnetic buttons (CTA & controls only, never project cards)
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const relY = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${relX}px, ${relY}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ==========================================================================
  // 5. Areas of Expertise Accordion + Interactive Capability Constellation
  // ==========================================================================
  const constellationData = {
    frontend: {
      title: '01 // FRONTEND ENGINEERING',
      projects: 'LINKED: ONCOPULSE · CATCHUP',
      desc: 'Responsive interfaces, modular component architecture, and full-stack web applications built for clarity and speed.',
      skills: ['Responsive Interfaces', 'Component Architecture', 'Full-Stack Web Apps', 'Interactive Experiences']
    },
    uiux: {
      title: '02 // UI/UX DESIGN',
      projects: 'LINKED: ONCOPULSE',
      desc: 'User flows, visual hierarchy, design systems, and accessibility-conscious interface craft.',
      skills: ['User Flows', 'Interface Design', 'Design Systems', 'Typography & Hierarchy', 'Accessibility']
    },
    agentic: {
      title: '03 // AGENTIC AI',
      projects: 'LINKED: GUILD · CATCHUP',
      desc: 'Multi-agent orchestration, tool calling, persistent memory systems, and deterministic reporting.',
      skills: ['Multi-Agent Orchestration', 'AI-Powered Apps', 'Tool Calling', 'Persistent Memory', 'Intelligent Reporting']
    },
    systems: {
      title: '04 // SYSTEMS & EXPERIMENTATION',
      projects: 'LINKED: GUILD · CATCHUP',
      desc: 'Native Android utilities, local-first storage, privacy-conscious engineering, and cybersecurity experimentation.',
      skills: ['Native Android Utilities', 'Local-First Architecture', 'Data Persistence', 'Privacy-Conscious Dev', 'Cybersecurity']
    }
  };

  const constNodes = document.querySelectorAll('[data-const-node]');
  const constNodeIndex = document.getElementById('constNodeIndex');
  const constNodeProjects = document.getElementById('constNodeProjects');
  const constNodeDesc = document.getElementById('constNodeDesc');
  const constNodeSkills = document.getElementById('constNodeSkills');
  const expertiseRows = document.querySelectorAll('.expertise-row');

  function openExpertiseRow(key) {
    expertiseRows.forEach(row => {
      const trigger = row.querySelector('.expertise-trigger');
      const panel = row.querySelector('.expertise-panel');
      const icon = row.querySelector('.exp-toggle-icon');
      const isMatch = row.getAttribute('data-expertise') === key;
      if (trigger && panel) {
        trigger.setAttribute('aria-expanded', String(isMatch));
        panel.hidden = !isMatch;
        row.classList.toggle('is-open', isMatch);
        if (icon) icon.textContent = isMatch ? '−' : '+';
      }
    });
  }

  function selectConstellationNode(key, syncAccordion = true) {
    const info = constellationData[key];
    if (!info) return;

    constNodes.forEach(btn => {
      const active = btn.getAttribute('data-const-node') === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (constNodeIndex) constNodeIndex.textContent = info.title;
    if (constNodeProjects) constNodeProjects.textContent = info.projects;
    if (constNodeDesc) constNodeDesc.textContent = info.desc;
    if (constNodeSkills) {
      constNodeSkills.innerHTML = info.skills.map(s => `<span>${s}</span>`).join('');
    }

    if (syncAccordion) {
      openExpertiseRow(key);
    }
  }

  constNodes.forEach(btn => {
    btn.addEventListener('click', () => {
      selectConstellationNode(btn.getAttribute('data-const-node'), true);
    });
  });

  expertiseRows.forEach(row => {
    const trigger = row.querySelector('.expertise-trigger');
    const panel = row.querySelector('.expertise-panel');
    const icon = row.querySelector('.exp-toggle-icon');
    const key = row.getAttribute('data-expertise');

    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      expertiseRows.forEach(other => {
        const otherBtn = other.querySelector('.expertise-trigger');
        const otherPanel = other.querySelector('.expertise-panel');
        const otherIcon = other.querySelector('.exp-toggle-icon');
        if (otherBtn && otherPanel) {
          otherBtn.setAttribute('aria-expanded', 'false');
          otherPanel.hidden = true;
          other.classList.remove('is-open');
          if (otherIcon) otherIcon.textContent = '+';
        }
      });

      if (!isOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        row.classList.add('is-open');
        if (icon) icon.textContent = '−';
        if (key) selectConstellationNode(key, false);
      }
    });
  });

  // ==========================================================================
  // 6. Selected Work: Horizontal Desktop Journey, Project-to-Expertise Links & Modal
  // ==========================================================================
  const workJourneyTrack = document.getElementById('workJourneyTrack');
  const workHorizontalTrack = document.getElementById('workHorizontalTrack');
  const workCounter = document.getElementById('workCounter');
  const workPrevBtn = document.getElementById('workPrevBtn');
  const workNextBtn = document.getElementById('workNextBtn');
  const projectPanels = document.querySelectorAll('.project-story-panel');

  const projectExpertiseMap = {
    guild: ['agentic', 'systems'],
    oncopulse: ['uiux', 'frontend'],
    catchup: ['frontend', 'agentic', 'systems']
  };

  let activeProjectIdx = 0;

  function highlightExpertiseForProject(projectId) {
    const linkedKeys = projectExpertiseMap[projectId] || [];
    constNodes.forEach(btn => {
      const k = btn.getAttribute('data-const-node');
      btn.classList.toggle('is-project-linked', linkedKeys.includes(k));
    });
    expertiseRows.forEach(row => {
      const k = row.getAttribute('data-expertise');
      row.classList.toggle('is-project-linked', linkedKeys.includes(k));
    });
  }

  function setWorkPanel(idx, scrollToPanel = false) {
    const clamped = Math.max(0, Math.min(projectPanels.length - 1, idx));
    activeProjectIdx = clamped;

    if (workHorizontalTrack && window.innerWidth > 1024 && !prefersReducedMotion) {
      workHorizontalTrack.style.transform = `translate3d(-${clamped * 100}vw, 0, 0)`;
    }
    if (workCounter) {
      workCounter.textContent = `0${clamped + 1} / 0${projectPanels.length}`;
    }

    projectPanels.forEach((panel, i) => {
      if (i === clamped) panel.classList.add('is-revealed');
    });

    const activePanel = projectPanels[clamped];
    if (activePanel) {
      const pid = activePanel.getAttribute('data-project-id');
      if (pid) highlightExpertiseForProject(pid);
    }

    if (scrollToPanel && workJourneyTrack && window.innerWidth > 1024 && !prefersReducedMotion) {
      const totalScrollable = workJourneyTrack.offsetHeight - window.innerHeight;
      const targetTop = workJourneyTrack.offsetTop + (clamped / 3) * totalScrollable + 20;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  }

  function updateWorkJourneyOnScroll() {
    if (!workJourneyTrack || !workHorizontalTrack || prefersReducedMotion || window.innerWidth <= 1024) return;
    const rect = workJourneyTrack.getBoundingClientRect();
    const scrollableDist = workJourneyTrack.offsetHeight - window.innerHeight;
    if (scrollableDist <= 0) return;

    const scrolledInto = Math.max(0, -rect.top);
    const ratio = Math.min(0.999, scrolledInto / scrollableDist);
    const idx = Math.floor(ratio * 3);

    if (idx !== activeProjectIdx) {
      setWorkPanel(idx, false);
    }
  }

  if (workPrevBtn) {
    workPrevBtn.addEventListener('click', () => setWorkPanel(activeProjectIdx - 1, true));
  }
  if (workNextBtn) {
    workNextBtn.addEventListener('click', () => setWorkPanel(activeProjectIdx + 1, true));
  }

  // Project Detail Modal Data (Strictly factual, zero invented metrics/URLs)
  const projectDetailsData = {
    guild: {
      meta: 'PROJECT 01 // MULTI-AGENT AI · COMPLETED',
      title: 'GUILD',
      overview: 'A self-organizing multi-agent coding swarm designed to retain experience across sessions rather than starting from zero on every prompt.',
      problem: 'Single-prompt AI code generators have no memory across sessions — every project starts from zero, repeating the same mistakes instead of improving over time.',
      contribution: 'Built the multi-agent swarm (Planner, Builder, Reviewer, Observer, and Packager) communicating peer-to-peer over a shared message bus, paired with a persistent SQLite Guild Memory system and Streamlit dashboard.',
      architecture: 'Agents coordinate over a shared peer-to-peer message bus. Execution outcomes update SQLite Guild Memory, computing confidence tiers that inform future tasks and can be inspected or overridden in Streamlit.',
      decisions: 'Chose SQLite for lightweight local persistence of agent confidence tiers and Streamlit for rapid human-in-the-loop profile inspection.',
      challenges: 'Preventing repeated agent loops and keeping peer-to-peer handoffs structured without losing state across sessions.',
      stack: 'OpenSwarm · Python 3.11+ · OpenAI API (GPT-4o / GPT-4o-mini) · SQLite · Streamlit · Docker',
      repoKey: 'GITHUB_GUILD_URL',
      mediaSlot: 'assets/images/projects/guild-preview.png'
    },
    oncopulse: {
      meta: 'PROJECT 02 // HEALTH TECH · UI/UX · COMPLETED',
      title: 'ONCOPULSE',
      overview: 'A patient and caregiver health tracking and clinician reporting workflow designed around safety, clarity, and usability.',
      problem: 'Oncology patients and caregivers often struggle to consistently log daily health metrics (hydration, food, temperature, blood pressure, oxygen, and symptoms) and turn them into clear updates for doctors between visits.',
      contribution: 'Designed the clinical tracking workflow, UI/UX screens, and deterministic rule-based reporting architecture that flags critical points without replacing clinician judgment, plus clinical safety, privacy, and usability reviews.',
      architecture: 'Structured daily metric entry feeds a deterministic rule-based reporting engine that compiles clinician-facing summaries with clear threshold flags.',
      decisions: 'Used deterministic rule checks rather than autonomous AI diagnosis so critical flags remain transparent, predictable, and strictly supportive of clinician review.',
      challenges: 'Balancing low-friction daily logging for fatigued users with structured, unambiguous summaries for clinicians.',
      stack: 'Python · JavaScript · React (frontend & UI/UX) · Rule-based reporting engine',
      repoKey: 'GITHUB_ONCOPULSE_URL',
      mediaSlot: 'assets/images/projects/oncopulse-preview.png'
    },
    catchup: {
      meta: 'PROJECT 03 // NATIVE ANDROID · AI · IN PROGRESS',
      title: 'CATCHUP',
      overview: 'A standalone local-first native Android utility that captures whitelisted group notifications and turns buried messages into concise digests.',
      problem: 'Important instructions, links, and media get buried in busy class WhatsApp groups with dozens of daily messages and overlapping community announcements.',
      contribution: 'Built the standalone native Android application from the ground up — integrating background notification listening, Room local SQLite storage, Gemini-powered message digests, custom Familjen Grotesk typography, light/dark modes, and group whitelisting.',
      architecture: 'Notification received via NotificationListenerService → filtered by whitelisted groups and stored locally in Room SQLite → processed into concise summaries via Gemini 2.5 Flash.',
      decisions: 'Prioritized local-first storage with Room and explicit group whitelisting so announcement noise is filtered before digest generation.',
      challenges: 'Handling noisy community announcement streams reliably in the background while keeping the UI calm and readable in both light and dark modes.',
      stack: 'Native Android (APK) · NotificationListenerService · Room (local SQLite) · Gemini 2.5 Flash API · Google AI Studio',
      repoKey: 'GITHUB_CATCHUP_URL',
      mediaSlot: 'assets/images/projects/catchup-preview.png'
    }
  };

  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const modalProjectMeta = document.getElementById('modalProjectMeta');
  const modalProjectTitle = document.getElementById('modalProjectTitle');
  const projectModalBody = document.getElementById('projectModalBody');
  const btnCloseProjectModal = document.getElementById('btnCloseProjectModal');

  function openProjectModal(projectId) {
    const data = projectDetailsData[projectId];
    if (!data || !projectModalBackdrop || !projectModalBody) return;

    highlightExpertiseForProject(projectId);

    if (modalProjectMeta) modalProjectMeta.textContent = data.meta;
    if (modalProjectTitle) modalProjectTitle.textContent = data.title;

    const repoUrl = ASSET_MAP.repositories[data.repoKey];
    const repoHtml = repoUrl
      ? `<a href="${repoUrl}" target="_blank" rel="noopener noreferrer" class="project-link-btn">Open GitHub Repository ↗</a>`
      : `<span class="mono-label muted">Repository URL Placeholder: [${data.repoKey}]</span>`;

    projectModalBody.innerHTML = `
      <div class="modal-section-block"><h4>Overview</h4><p>${data.overview}</p></div>
      <div class="modal-section-block"><h4>Problem</h4><p>${data.problem}</p></div>
      <div class="modal-section-block"><h4>My Contribution</h4><p>${data.contribution}</p></div>
      <div class="modal-section-block"><h4>Architecture / Workflow</h4><p>${data.architecture}</p></div>
      <div class="modal-section-block"><h4>Technical Decisions</h4><p>${data.decisions}</p></div>
      <div class="modal-section-block"><h4>Challenges</h4><p>${data.challenges}</p></div>
      <div class="modal-section-block"><h4>Technology Stack</h4><p>${data.stack}</p></div>
      <div class="modal-section-block"><h4>Media &amp; Links</h4><p class="mono-label muted">Screenshot Slot: ${data.mediaSlot}</p><div style="margin-top:0.65rem;">${repoHtml}</div></div>
    `;

    projectModalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (btnCloseProjectModal) btnCloseProjectModal.focus();
  }

  function closeProjectModal() {
    if (!projectModalBackdrop || projectModalBackdrop.hidden) return;
    projectModalBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-explore-project]').forEach(btn => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-explore-project'));
    });
  });

  if (btnCloseProjectModal) btnCloseProjectModal.addEventListener('click', closeProjectModal);
  if (projectModalBackdrop) {
    projectModalBackdrop.addEventListener('click', (e) => {
      if (e.target === projectModalBackdrop) closeProjectModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModalBackdrop && !projectModalBackdrop.hidden) {
      closeProjectModal();
    }
  });

  // CatchUp phone Light/Dark mockup toggle
  const btnTogglePhoneTheme = document.getElementById('btnTogglePhoneTheme');
  const catchupPhoneMockup = document.getElementById('catchupPhoneMockup');
  if (btnTogglePhoneTheme && catchupPhoneMockup) {
    btnTogglePhoneTheme.addEventListener('click', () => {
      const isLight = catchupPhoneMockup.classList.toggle('phone-light');
      catchupPhoneMockup.classList.toggle('phone-dark', !isLight);
      btnTogglePhoneTheme.setAttribute('aria-pressed', String(isLight));
    });
  }

  // Repository placeholder links
  document.querySelectorAll('[data-repo-placeholder]').forEach(link => {
    const key = link.getAttribute('data-repo-placeholder');
    const url = ASSET_MAP.repositories[key];
    if (url) {
      link.setAttribute('href', url);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    } else {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const name = link.getAttribute('data-project-name') || 'Project';
        showToast(`${name} repository link placeholder [${key}] — add URL in app.js.`);
      });
    }
  });

  // ==========================================================================
  // 7. Signature Experience: THE BUILD LOOP
  // ==========================================================================
  const buildLoopTrack = document.getElementById('buildLoopTrack');
  const buildLoopCanvas = document.getElementById('buildLoopCanvas');
  const buildLoopStageTag = document.getElementById('buildLoopStageTag');
  const loopProgressFill = document.getElementById('loopProgressFill');
  const loopStageBtns = document.querySelectorAll('.loop-stage-btn');

  const stageNames = ['IDEA', 'DESIGN', 'ENGINEER', 'INTELLIGENCE', 'EVOLVE'];
  let activeBuildStage = 0;

  function setBuildStage(stageIdx) {
    const clamped = Math.max(0, Math.min(4, stageIdx));
    activeBuildStage = clamped;

    if (buildLoopCanvas) {
      buildLoopCanvas.setAttribute('data-stage', String(clamped));
    }
    if (buildLoopStageTag) {
      buildLoopStageTag.textContent = `STAGE 0${clamped + 1} // ${stageNames[clamped]}`;
    }
    if (loopProgressFill) {
      loopProgressFill.style.width = `${((clamped + 1) / 5) * 100}%`;
    }
    loopStageBtns.forEach((btn, idx) => {
      const isMatch = idx === clamped;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });
  }

  function updateBuildLoopOnScroll() {
    if (!buildLoopTrack || prefersReducedMotion || window.innerWidth <= 1024) return;
    const rect = buildLoopTrack.getBoundingClientRect();
    const scrollableDist = buildLoopTrack.offsetHeight - window.innerHeight;
    if (scrollableDist <= 0) return;

    const scrolledInto = Math.max(0, -rect.top);
    const ratio = Math.min(0.999, scrolledInto / scrollableDist);
    const stageIdx = Math.floor(ratio * 5);

    if (stageIdx !== activeBuildStage) {
      setBuildStage(stageIdx);
    }
  }

  loopStageBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      setBuildStage(idx);
    });
  });

  // ==========================================================================
  // 8. Interactive Lab — UI/UX Design Token Tuner (Real WCAG Contrast Math)
  // ==========================================================================
  const themeButtons = document.querySelectorAll('#tokenTunerPanel [data-theme]');
  const radiusButtons = document.querySelectorAll('#radiusToggleGroup [data-radius]');
  const densityButtons = document.querySelectorAll('#densityToggleGroup [data-density]');

  const liveTunableCard = document.getElementById('liveTunableCard');
  const tunableBadge = document.getElementById('tunableBadge');
  const tunableBtn = document.getElementById('tunableBtn');
  const currentThemeLabel = document.getElementById('currentThemeLabel');
  const currentRadiusLabel = document.getElementById('currentRadiusLabel');
  const currentDensityLabel = document.getElementById('currentDensityLabel');
  const codeTokenBg = document.getElementById('codeTokenBg');
  const codeTokenText = document.getElementById('codeTokenText');
  const codeTokenAccent = document.getElementById('codeTokenAccent');
  const codeTokenRadius = document.getElementById('codeTokenRadius');
  const codeTokenPadding = document.getElementById('codeTokenPadding');
  const wcagBadge = document.getElementById('wcagBadge');
  const btnCopyTokens = document.getElementById('btnCopyTokens');

  const tokenThemes = {
    blue: {
      name: 'Editorial Blue',
      bg: '#191B20',
      fg: '#F1EFE8',
      accent: '#547BFF',
      btnText: '#FFFFFF',
      border: '#547BFF'
    },
    lime: {
      name: 'Signal Lime',
      bg: '#101114',
      fg: '#F1EFE8',
      accent: '#D7FF64',
      btnText: '#101114',
      border: '#D7FF64'
    },
    obsidian: {
      name: 'Paper & Ink',
      bg: '#F1EFE8',
      fg: '#171717',
      accent: '#547BFF',
      btnText: '#FFFFFF',
      border: '#171717'
    }
  };

  let activeTheme = 'blue';
  let activeRadius = '4px';
  let activeDensity = 'comfortable';

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function getRelativeLuminance(hex) {
    const [r, g, b] = hexToRgb(hex).map(v => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function getContrastRatio(hexA, hexB) {
    const l1 = getRelativeLuminance(hexA);
    const l2 = getRelativeLuminance(hexB);
    const bright = Math.max(l1, l2);
    const dark = Math.min(l1, l2);
    return (bright + 0.05) / (dark + 0.05);
  }

  function applyTunerTokens() {
    const palette = tokenThemes[activeTheme];
    const paddingVal = activeDensity === 'compact' ? '1rem' : (activeDensity === 'spacious' ? '2rem' : '1.5rem');

    if (liveTunableCard) {
      liveTunableCard.style.backgroundColor = palette.bg;
      liveTunableCard.style.color = palette.fg;
      liveTunableCard.style.borderColor = palette.border;
      liveTunableCard.style.borderRadius = activeRadius;
      liveTunableCard.style.padding = paddingVal;
    }

    if (tunableBadge) {
      tunableBadge.style.backgroundColor = palette.accent;
      tunableBadge.style.color = palette.btnText;
    }

    if (tunableBtn) {
      tunableBtn.style.backgroundColor = palette.accent;
      tunableBtn.style.color = palette.btnText;
      tunableBtn.style.borderRadius = activeRadius;
    }

    if (codeTokenBg) codeTokenBg.textContent = `--surface-bg: ${palette.bg};`;
    if (codeTokenText) codeTokenText.textContent = `--surface-fg: ${palette.fg};`;
    if (codeTokenAccent) codeTokenAccent.textContent = `--accent-color: ${palette.accent};`;
    if (codeTokenRadius) codeTokenRadius.textContent = `--border-radius: ${activeRadius};`;
    if (codeTokenPadding) codeTokenPadding.textContent = `--card-padding: ${paddingVal};`;

    if (wcagBadge) {
      const ratio = getContrastRatio(palette.fg, palette.bg);
      const formatted = ratio.toFixed(2);
      const grade = ratio >= 7 ? 'WCAG AAA' : (ratio >= 4.5 ? 'WCAG AA' : 'FAIL');
      wcagBadge.textContent = `${formatted}:1 (${grade})`;
    }
  }

  themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      themeButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTheme = btn.getAttribute('data-theme');
      if (currentThemeLabel) currentThemeLabel.textContent = tokenThemes[activeTheme].name;
      applyTunerTokens();
    });
  });

  radiusButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      radiusButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeRadius = btn.getAttribute('data-radius');
      if (currentRadiusLabel) currentRadiusLabel.textContent = activeRadius;
      applyTunerTokens();
    });
  });

  densityButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      densityButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDensity = btn.getAttribute('data-density');
      if (currentDensityLabel) {
        currentDensityLabel.textContent = activeDensity.charAt(0).toUpperCase() + activeDensity.slice(1);
      }
      applyTunerTokens();
    });
  });

  if (tunableBtn) {
    tunableBtn.addEventListener('click', () => {
      showToast('Token preview state verified.');
    });
  }

  if (btnCopyTokens) {
    btnCopyTokens.addEventListener('click', () => {
      const codePre = document.getElementById('tokenCodePre');
      if (codePre) {
        copyToClipboard(codePre.innerText, 'Copied computed CSS variables.');
      }
    });
  }

  // ==========================================================================
  // 9. Interactive Lab — Agent Execution Simulator (Deterministic Simulation)
  // ==========================================================================
  const scenarioSelect = document.getElementById('scenarioSelect');
  const btnRunTrace = document.getElementById('btnRunTrace');
  const btnCopyTrace = document.getElementById('btnCopyTrace');
  const terminalLog = document.getElementById('terminalLog');

  const stepPlanner = document.getElementById('stepPlanner');
  const stepTool = document.getElementById('stepTool');
  const stepVerifier = document.getElementById('stepVerifier');
  const iconStep1 = document.getElementById('iconStep1');
  const iconStep2 = document.getElementById('iconStep2');
  const iconStep3 = document.getElementById('iconStep3');

  const scenarioTraces = {
    wireframe: [
      { delay: 280, tag: 'plan', text: '[SIM] Parsed layout tree: 1 header, 3 project sections, 2 interactive panels.' },
      { delay: 680, tag: 'plan', text: '[SIM] Generated component schema with responsive breakpoints.' },
      { delay: 1080, tag: 'tool', text: '[SIM] Tool Router -> compileSemanticMarkup(layoutSchema, tokens)' },
      { delay: 1480, tag: 'tool', text: '[SIM] Emitted modular HTML/CSS structure with zero external dependencies.' },
      { delay: 1880, tag: 'verify', text: '[SIM] Verifier -> Heading hierarchy valid; contrast ratio >= 4.5:1.' },
      { delay: 2250, tag: 'info', text: '[SIM] Simulated trace complete.' }
    ],
    clinical: [
      { delay: 280, tag: 'plan', text: '[SIM] Loaded structured daily log: hydration, temp, BP, SpO2, symptoms.' },
      { delay: 680, tag: 'plan', text: '[SIM] Defined deterministic threshold boundaries for clinician brief.' },
      { delay: 1080, tag: 'tool', text: '[SIM] Tool Router -> ruleEngine.evaluateVitals(dailyEntry)' },
      { delay: 1480, tag: 'tool', text: '[SIM] Flagged elevated temp (38.1°C) for clinician review; non-diagnostic.' },
      { delay: 1880, tag: 'verify', text: '[SIM] Verifier -> Confirmed disclaimer & human-review boundary intact.' },
      { delay: 2250, tag: 'info', text: '[SIM] Simulated clinical reporting trace complete.' }
    ],
    'api-fallback': [
      { delay: 280, tag: 'plan', text: '[SIM] Dispatching primary data request with strict timeout budget.' },
      { delay: 680, tag: 'tool', text: '[SIM] Tool Router -> Primary endpoint returned simulated 503.' },
      { delay: 1080, tag: 'plan', text: '[SIM] Circuit breaker triggered; switching to local cached fallback.' },
      { delay: 1480, tag: 'tool', text: '[SIM] Fallback tool returned local snapshot (200 OK).' },
      { delay: 1880, tag: 'verify', text: '[SIM] Verifier -> Schema integrity validated on fallback payload.' },
      { delay: 2250, tag: 'info', text: '[SIM] Simulated fallback recovery complete.' }
    ]
  };

  let isTracing = false;

  function resetPipelineVisuals() {
    [stepPlanner, stepTool, stepVerifier].forEach(el => {
      if (el) el.classList.remove('in-progress', 'completed');
    });
    if (iconStep1) iconStep1.textContent = 'IDLE';
    if (iconStep2) iconStep2.textContent = 'IDLE';
    if (iconStep3) iconStep3.textContent = 'IDLE';
  }

  function appendLogLine(ts, tag, text) {
    if (!terminalLog) return;
    const row = document.createElement('div');
    row.className = 'log-entry';
    row.innerHTML = `<span class="log-ts">[${ts}]</span><span class="log-level ${tag}">${tag.toUpperCase()}</span><span class="log-txt"></span>`;
    row.querySelector('.log-txt').textContent = text;
    terminalLog.appendChild(row);
    terminalLog.scrollTop = terminalLog.scrollHeight;
  }

  function runAgentTrace() {
    if (isTracing) return;
    isTracing = true;
    if (btnRunTrace) btnRunTrace.disabled = true;

    resetPipelineVisuals();
    if (terminalLog) terminalLog.innerHTML = '';

    const key = scenarioSelect ? scenarioSelect.value : 'wireframe';
    const steps = scenarioTraces[key] || scenarioTraces.wireframe;
    const label = scenarioSelect ? scenarioSelect.options[scenarioSelect.selectedIndex].text : key;

    appendLogLine('00:00.00', 'info', `Starting simulated trace: ${label}`);

    if (stepPlanner) stepPlanner.classList.add('in-progress');
    if (iconStep1) iconStep1.textContent = 'ACTIVE';

    setTimeout(() => {
      if (stepPlanner) { stepPlanner.classList.remove('in-progress'); stepPlanner.classList.add('completed'); }
      if (iconStep1) iconStep1.textContent = 'DONE';
      if (stepTool) stepTool.classList.add('in-progress');
      if (iconStep2) iconStep2.textContent = 'ACTIVE';
    }, 950);

    setTimeout(() => {
      if (stepTool) { stepTool.classList.remove('in-progress'); stepTool.classList.add('completed'); }
      if (iconStep2) iconStep2.textContent = 'DONE';
      if (stepVerifier) stepVerifier.classList.add('in-progress');
      if (iconStep3) iconStep3.textContent = 'ACTIVE';
    }, 1750);

    setTimeout(() => {
      if (stepVerifier) { stepVerifier.classList.remove('in-progress'); stepVerifier.classList.add('completed'); }
      if (iconStep3) iconStep3.textContent = 'DONE';
      isTracing = false;
      if (btnRunTrace) btnRunTrace.disabled = false;
      showToast('Simulated agent trace completed.');
    }, 2400);

    steps.forEach(item => {
      setTimeout(() => {
        const sec = (item.delay / 1000).toFixed(2).padStart(5, '0');
        appendLogLine(`00:${sec}`, item.tag, item.text);
      }, item.delay);
    });
  }

  if (btnRunTrace) btnRunTrace.addEventListener('click', runAgentTrace);

  if (btnCopyTrace) {
    btnCopyTrace.addEventListener('click', () => {
      if (terminalLog) {
        copyToClipboard(terminalLog.innerText, 'Copied simulated trace log.');
      }
    });
  }

  // ==========================================================================
  // 10. Initial Execution
  // ==========================================================================
  applyTunerTokens();
  updateScrollState();
  setBuildStage(0);
  setWorkPanel(0, false);
  selectConstellationNode('frontend', true);

})();
