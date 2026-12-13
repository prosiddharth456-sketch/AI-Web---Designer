(() => {
  const STORAGE_KEY = 'sitecraft_ai_state_v1';

  const THEME_PRESETS = {
    modern: {
      primary: '#4f46e5',
      bg: '#ffffff',
      text: '#0f172a',
      surface: '#f8fafc',
      muted: '#475569',
      font: 'clean',
      radius: 'rounded'
    },
    warm: {
      primary: '#b45309',
      bg: '#fffbeb',
      text: '#292524',
      surface: '#fef3c7',
      muted: '#57534e',
      font: 'editorial',
      radius: 'rounded'
    },
    dark: {
      primary: '#10b981',
      bg: '#0f172a',
      text: '#f8fafc',
      surface: '#1e293b',
      muted: '#94a3b8',
      font: 'geometric',
      radius: 'sharp'
    },
    pastel: {
      primary: '#db2777',
      bg: '#fdf2f8',
      text: '#3b0764',
      surface: '#fce7f3',
      muted: '#6b21a8',
      font: 'friendly',
      radius: 'pill'
    }
  };

  const FONT_FAMILIES = {
    clean: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    editorial: "Georgia, 'Times New Roman', serif",
    geometric: "'Trebuchet MS', 'Segoe UI', sans-serif",
    friendly: "'Nunito', 'Segoe UI', Roboto, sans-serif"
  };

  const RADIUS_VALUES = {
    sharp: { card: '6px', button: '6px' },
    rounded: { card: '16px', button: '10px' },
    pill: { card: '24px', button: '999px' }
  };

  const DEFAULT_STATE = {
    preset: 'modern',
    colors: {
      primary: '#4f46e5',
      bg: '#ffffff',
      text: '#0f172a'
    },
    font: 'clean',
    radius: 'rounded',
    heroLayout: 'centered',
    sections: {
      nav: true,
      hero: true,
      features: true,
      about: true,
      testimonials: true,
      contact: true,
      footer: true
    },
    content: {
      brand: 'BrightLeaf Studio',
      badge: '✨ Welcoming New Clients',
      headline: 'Design experiences people love to remember.',
      subheadline: 'We help small businesses and creators turn simple ideas into warm, trustworthy websites and digital products—no tech jargon required.',
      cta: 'Get Started Today',
      secondaryCta: 'See Our Work',
      heroEmoji: '🚀',
      heroCaption: 'Crafted with care & clarity',
      featuresTitle: 'Why People Choose Us',
      features: [
        { icon: '⚡', title: 'Fast & Reliable', desc: 'Everything loads quickly on phones, tablets, and desktop screens.' },
        { icon: '🎨', title: 'Tailored to Your Brand', desc: 'Colors, words, and layout shaped around your unique personality.' },
        { icon: '🤝', title: 'Human-Friendly Support', desc: 'Clear communication and simple steps from start to launch.' }
      ],
      aboutTitle: 'Our Story',
      aboutText: 'Started with a simple belief: great design should feel effortless for everyone. Whether you are launching a neighborhood shop or a global idea, we focus on clarity, warmth, and results.',
      testimonialsTitle: 'Kind Words from Customers',
      testimonials: [
        { quote: 'Working with them felt completely stress-free. Our new site brought in double the inquiries in week one!', author: 'Hannah R., Small Business Owner' },
        { quote: 'Clean, fast, and so easy to understand. Exactly what we needed.', author: 'Daniel K., Independent Creator' }
      ],
      contactTitle: 'Let’s Build Something Great',
      contactSubtitle: 'Send us a quick note and we will reply within one business day.',
      footerNote: 'Made with care. All rights reserved.'
    }
  };

  const INDUSTRY_BLUEPRINTS = [
    {
      match: ['coffee', 'cafe', 'espresso', 'roast', 'tea', 'bistro'],
      preset: 'warm',
      heroLayout: 'split',
      content: {
        brand: 'Roast & Bloom',
        badge: '☕ Freshly Roasted Daily',
        headline: 'Slow mornings start with an unforgettable cup.',
        subheadline: 'Small-batch specialty coffee, house-made syrups, and cozy corners built for good conversation and quiet focus.',
        cta: 'Explore Our Menu',
        secondaryCta: 'Visit the Cafe',
        heroEmoji: '☕',
        heroCaption: 'Single-origin pours & warm pastries',
        featuresTitle: 'Crafted in Every Cup',
        features: [
          { icon: '🌱', title: 'Ethically Sourced Beans', desc: 'Direct-trade harvests roasted weekly for peak aroma and sweetness.' },
          { icon: '🥐', title: 'Morning Bakehouse', desc: 'Flaky croissants and seasonal loaves baked fresh before sunrise.' },
          { icon: '📶', title: 'Cozy Workspace', desc: 'Fast Wi-Fi, sunlit tables, and plenty of outlets for relaxed work.' }
        ],
        aboutTitle: 'Rooted in Our Neighborhood',
        aboutText: 'We opened our doors to create a welcoming third place where neighbors gather over honest, carefully brewed coffee.',
        testimonials: [
          { quote: 'The best oat latte in town and such a peaceful vibe to read or work.', author: 'Claire M., Regular Guest' },
          { quote: 'Warm staff, incredible espresso, and pastries that sell out for a reason!', author: 'Sam T., Local Foodie' }
        ],
        contactTitle: 'Order Ahead or Say Hello',
        contactSubtitle: 'Planning a catering order or coffee tasting? Drop us a message below.'
      }
    },
    {
      match: ['bakery', 'cake', 'pastry', 'bread', 'cookie', 'sweet', 'dessert'],
      preset: 'pastel',
      heroLayout: 'split',
      content: {
        brand: 'Sweet Crumb Bakery',
        badge: '🥐 Baked Fresh Every Morning',
        headline: 'Handmade pastries & celebration cakes made with real butter.',
        subheadline: 'From flaky sourdough croissants to custom birthday cakes, every treat is mixed, shaped, and baked from scratch in our kitchen.',
        cta: 'Order Fresh Treats',
        secondaryCta: 'View Daily Menu',
        heroEmoji: '🍰',
        heroCaption: 'Warm from the oven at 7 AM',
        featuresTitle: 'What Makes Us Special',
        features: [
          { icon: '🌾', title: 'Organic Flour & Dairy', desc: 'Simple, wholesome pantry ingredients with zero artificial shortcuts.' },
          { icon: '🎂', title: 'Custom Celebration Cakes', desc: 'Personalized flavors and floral piping for birthdays and weddings.' },
          { icon: '🎁', title: 'Gift Boxes & Catering', desc: 'Beautiful pastry boxes ready for office mornings and family brunches.' }
        ],
        aboutTitle: 'Our Kitchen Story',
        aboutText: 'Inspired by grandmother’s recipe cards, Sweet Crumb brings nostalgic flavors together with playful modern touches.',
        testimonials: [
          { quote: 'They made our wedding cake and every single guest asked for seconds!', author: 'Priya & Leo' },
          { quote: 'The cinnamon brioche alone is worth the morning walk.', author: 'Marcus V.' }
        ],
        contactTitle: 'Request a Custom Order',
        contactSubtitle: 'Tell us your event date and favorite flavors—we’ll take care of the rest.'
      }
    },
    {
      match: ['portfolio', 'photographer', 'photography', 'designer', 'freelance', 'artist', 'writer'],
      preset: 'modern',
      heroLayout: 'split',
      content: {
        brand: 'Maya Lin Studio',
        badge: '📷 Available for 2026 Projects',
        headline: 'Capturing honest stories through thoughtful visual craft.',
        subheadline: 'I partner with founders, magazines, and creative teams to produce editorial imagery and clean brand identities that stand out.',
        cta: 'Book a Discovery Call',
        secondaryCta: 'Selected Works',
        heroEmoji: '📸',
        heroCaption: 'Editorial • Brand • Storytelling',
        featuresTitle: 'How I Can Help',
        features: [
          { icon: '✨', title: 'Brand & Editorial Shoots', desc: 'Natural lighting and authentic framing tailored to your audience.' },
          { icon: '🎯', title: 'Creative Direction', desc: 'Clear moodboards, shot lists, and styling from concept to delivery.' },
          { icon: '⚡', title: 'Quick Gallery Delivery', desc: 'Curated, print-ready high-resolution files delivered on schedule.' }
        ],
        aboutTitle: 'About Me',
        aboutText: 'With 8 years of experience across editorial and commercial work, I believe the best visuals feel effortless, human, and timeless.',
        testimonials: [
          { quote: 'Maya immediately understood our brand voice and delivered images we use everywhere.', author: 'Elena G., Creative Lead' },
          { quote: 'Calm on set, sharp eye for detail, and an absolute joy to collaborate with.', author: 'Noah B., Founder' }
        ],
        contactTitle: 'Have a Project in Mind?',
        contactSubtitle: 'Share a few details about your timeline and vision below.'
      }
    },
    {
      match: ['fitness', 'gym', 'coach', 'workout', 'training', 'yoga', 'wellness', 'health'],
      preset: 'dark',
      heroLayout: 'centered',
      content: {
        brand: 'PeakPulse Coaching',
        badge: '💪 1-on-1 & Group Programs',
        headline: 'Build real strength and energy that lasts beyond the gym.',
        subheadline: 'Personalized workout plans, sustainable nutrition habits, and weekly check-ins designed around your busy schedule.',
        cta: 'Start Your Free Trial',
        secondaryCta: 'View Programs',
        heroEmoji: '🏋️',
        heroCaption: 'Strength • Mobility • Consistency',
        featuresTitle: 'Training Built Around You',
        features: [
          { icon: '📋', title: 'Custom Weekly Plans', desc: 'Workouts tailored to your equipment, experience level, and goals.' },
          { icon: '🥗', title: 'Flexible Nutrition', desc: 'Practical meal guidance with no crash diets or extreme rules.' },
          { icon: '📈', title: 'Progress Tracking', desc: 'Weekly coach feedback to keep you motivated and injury-free.' }
        ],
        aboutTitle: 'Why PeakPulse Works',
        aboutText: 'Fitness shouldn’t take over your life—it should power it. We focus on steady habits that help you feel stronger every month.',
        testimonials: [
          { quote: 'Lost 14 pounds in 4 months while actually enjoying my workouts for the first time.', author: 'Jordan P.' },
          { quote: 'The accountability check-ins kept me going even on crazy work weeks.', author: 'Alicia W.' }
        ],
        contactTitle: 'Claim Your Free Intro Session',
        contactSubtitle: 'Tell us your main goal and we will match you with the right plan.'
      }
    },
    {
      match: ['saas', 'app', 'software', 'startup', 'tech', 'ai', 'productivity', 'platform'],
      preset: 'modern',
      heroLayout: 'centered',
      content: {
        brand: 'FocusFlow',
        badge: '🚀 New Release 2.0',
        headline: 'Organize your team’s work without the messy spreadsheets.',
        subheadline: 'Plan projects, automate routine updates, and keep everyone aligned in one calm workspace built for fast-moving teams.',
        cta: 'Start Free for 14 Days',
        secondaryCta: 'Watch 2-Min Demo',
        heroEmoji: '⚡',
        heroCaption: 'Loved by 12,000+ modern teams',
        featuresTitle: 'Everything You Need, Nothing You Don’t',
        features: [
          { icon: '🧩', title: 'Visual Project Boards', desc: 'Drag-and-drop clarity so everyone knows what happens next.' },
          { icon: '🤖', title: 'Smart Summaries', desc: 'Automatic weekly progress recaps without extra status meetings.' },
          { icon: '🔒', title: 'Bank-Grade Security', desc: 'Encrypted data storage and simple permission controls out of the box.' }
        ],
        aboutTitle: 'Built for Calm Focus',
        aboutText: 'We created FocusFlow because work tools should save you time—not create more notifications. Clean, fast, and intuitive from day one.',
        testimonials: [
          { quote: 'Our team cut status meetings in half during the very first week.', author: 'Rachel S., Product Lead' },
          { quote: 'Even our non-technical teammates picked it up in five minutes.', author: 'Owen D., Operations' }
        ],
        contactTitle: 'Questions or Team Demos?',
        contactSubtitle: 'Send us a message and a real human will help you get set up.'
      }
    }
  ];

  let state = loadState();
  state.seo = state.seo || { title: state.content.brand + ' | Official Website', description: state.content.subheadline || '' };
  state.extraSections = Array.isArray(state.extraSections) ? state.extraSections : [];
  state.heroImage = safeImageSource(state.heroImage || '');
  let syncFromInputTimer = null;
  const historyStack = [JSON.stringify(state)];
  let historyIndex = 0;
  let historyTimer = null;
  let restoringHistory = false;

  const els = {
    promptForm: document.getElementById('ai-prompt-form'),
    promptInput: document.getElementById('ai-prompt-input'),
    btnGenerate: document.getElementById('btn-generate'),
    previewFrame: document.getElementById('preview-frame'),
    previewWrapper: document.getElementById('preview-wrapper'),
    aiModePill: document.getElementById('ai-mode-pill'),
    colorPrimary: document.getElementById('color-primary'),
    colorBg: document.getElementById('color-bg'),
    colorText: document.getElementById('color-text'),
    selectFont: document.getElementById('select-font'),
    selectRadius: document.getElementById('select-radius'),
    inputBrand: document.getElementById('input-brand'),
    inputBadge: document.getElementById('input-badge'),
    inputHeadline: document.getElementById('input-headline'),
    inputSubheadline: document.getElementById('input-subheadline'),
    inputCta: document.getElementById('input-cta'),
    inputAboutTitle: document.getElementById('input-about-title'),
    inputAboutText: document.getElementById('input-about-text'),
    toggleNav: document.getElementById('toggle-nav'),
    toggleHero: document.getElementById('toggle-hero'),
    toggleFeatures: document.getElementById('toggle-features'),
    toggleAbout: document.getElementById('toggle-about'),
    toggleTestimonials: document.getElementById('toggle-testimonials'),
    toggleContact: document.getElementById('toggle-contact'),
    toggleFooter: document.getElementById('toggle-footer'),
    btnReset: document.getElementById('btn-reset'),
    btnViewCode: document.getElementById('btn-view-code'),
    btnDownload: document.getElementById('btn-download'),
    btnProTools: document.getElementById('btn-pro-tools'),
    btnUndo: document.getElementById('btn-undo'),
    btnRedo: document.getElementById('btn-redo'),
    proToolsModal: document.getElementById('pro-tools-modal'),
    codeModal: document.getElementById('code-modal'),
    codeOutput: document.getElementById('code-output'),
    btnCopyCode: document.getElementById('btn-copy-code'),
    btnModalDownload: document.getElementById('btn-modal-download'),
    toast: document.getElementById('toast')
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...clone(DEFAULT_STATE),
        ...parsed,
        colors: { ...DEFAULT_STATE.colors, ...(parsed.colors || {}) },
        sections: { ...DEFAULT_STATE.sections, ...(parsed.sections || {}) },
        content: { ...DEFAULT_STATE.content, ...(parsed.content || {}) }
      };
    } catch {
      return clone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* storage quota */ }
    if (!restoringHistory) {
      clearTimeout(historyTimer);
      historyTimer = setTimeout(() => {
        const snapshot = JSON.stringify(state);
        if (historyStack[historyIndex] !== snapshot) {
          historyStack.splice(historyIndex + 1);
          historyStack.push(snapshot);
          if (historyStack.length > 40) historyStack.shift();
          historyIndex = historyStack.length - 1;
          updateHistoryButtons();
        }
      }, 450);
    }
  }

  function updateHistoryButtons() {
    if (els.btnUndo) els.btnUndo.disabled = historyIndex <= 0;
    if (els.btnRedo) els.btnRedo.disabled = historyIndex >= historyStack.length - 1;
  }

  function restoreHistory(index) {
    if (index < 0 || index >= historyStack.length) return;
    historyIndex = index; restoringHistory = true;
    state = JSON.parse(historyStack[historyIndex]);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    syncControlsFromState(); renderPreview(); renderExtraSectionsList(); updateHistoryButtons();
    restoringHistory = false;
  }

  function exportProject() {
    const blob = new Blob([JSON.stringify({ format: 'sitecraft-project', version: 2, exportedAt: new Date().toISOString(), state }, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = `${slugify(state.content.brand)}-sitecraft-project.json`; a.click(); URL.revokeObjectURL(url);
    showToast('Editable project backup exported.');
  }

  function slugify(value) { return String(value || 'sitecraft-project').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'sitecraft-project'; }

  function importProject(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const imported = parsed.state || parsed;
        if (!imported.content || !imported.colors || !imported.sections) throw new Error('Invalid project file');
        state = { ...clone(DEFAULT_STATE), ...imported, seo: imported.seo || {}, extraSections: imported.extraSections || [], heroImage: safeImageSource(imported.heroImage || '') };
        saveState(); historyStack.splice(0, historyStack.length, JSON.stringify(state)); historyIndex = 0;
        syncControlsFromState(); renderPreview(); renderExtraSectionsList(); updateHistoryButtons();
        showToast('Project imported successfully.');
      } catch { showToast('Could not import this file. Choose a valid SiteCraft JSON project.'); }
    };
    reader.readAsText(file);
  }

  function addExtraSection(type) {
    const presets = {
      pricing: {title:'Simple, transparent pricing', subtitle:'Choose the plan that fits your needs.', cards:[['Starter','₹999','A clear starting point'],['Growth','₹2,499','More room to grow'],['Premium','Let’s talk','A tailored solution']]},
      faq: {title:'Frequently asked questions', subtitle:'Quick answers to common questions.', cards:[['How do I get started?','Contact our team and we will guide you through the next steps.'],['How can I get support?','Reach us through the contact section.'],['Can I customise the service?','Yes. Options can be tailored to your requirements.']]},
      gallery: {title:'A closer look', subtitle:'Showcase your work, products or space.', cards:[['Project One','Add a short description'],['Project Two','Add a short description'],['Project Three','Add a short description']]},
      team: {title:'Meet the team', subtitle:'The people behind the work.', cards:[['Founder','Leadership & strategy'],['Creative Lead','Design & experience'],['Operations','Making it happen']]},
      stats: {title:'The impact so far', subtitle:'A few numbers that tell our story.', cards:[['500+','Happy customers'],['98%','Client satisfaction'],['24/7','Support availability']]},
      menu: {title:'Popular picks', subtitle:'A few customer favourites.', cards:[['Signature Special','₹249','A customer favourite'],['House Classic','₹199','Made fresh every day'],['Seasonal Pick','₹299','Available for a limited time']]}
    };
    if (!presets[type]) return;
    state.extraSections.push({id: `${type}-${Date.now()}`, type, ...clone(presets[type])});
    saveState(); renderPreview(); renderExtraSectionsList(); showToast(`${type[0].toUpperCase()+type.slice(1)} section added.`);
  }

  function renderExtraSectionsList() {
    const host = document.getElementById('extra-sections-list'); if (!host) return;
    host.innerHTML = state.extraSections.map((item, i) => `<div class="extra-section-editor">
      <div class="extra-section-row"><strong>${escapeHtml(item.type.toUpperCase())}</strong><div><button data-move-section="${i}" data-direction="-1" aria-label="Move up" ${i===0?'disabled':''}>↑</button><button data-move-section="${i}" data-direction="1" aria-label="Move down" ${i===state.extraSections.length-1?'disabled':''}>↓</button><button data-remove-section="${i}" aria-label="Remove section">✕</button></div></div>
      <label>Section heading<input data-extra-field="title" data-section-index="${i}" value="${escapeHtml(item.title || '')}" maxlength="90"></label>
      <label>Section intro<input data-extra-field="subtitle" data-section-index="${i}" value="${escapeHtml(item.subtitle || '')}" maxlength="180"></label>
      ${(item.cards || []).map((card, ci) => `<div class="extra-card-editor"><small>Item ${ci+1}</small><input aria-label="Item ${ci+1} title" data-extra-card-field="0" data-section-index="${i}" data-card-index="${ci}" value="${escapeHtml(card[0] || '')}" maxlength="80"><input aria-label="Item ${ci+1} detail" data-extra-card-field="1" data-section-index="${i}" data-card-index="${ci}" value="${escapeHtml(card[1] || '')}" maxlength="140">${card.length>2 ? `<input aria-label="Item ${ci+1} description" data-extra-card-field="2" data-section-index="${i}" data-card-index="${ci}" value="${escapeHtml(card[2] || '')}" maxlength="180">` : ''}</div>`).join('')}
    </div>`).join('') || '<small>No additional sections yet.</small>';
  }

  function buildExtraSectionsHTML() {
    return (state.extraSections || []).map(section => {
      const cards = (section.cards || []).map(card => `<article class="card"><h3>${escapeHtml(card[0])}</h3><p>${escapeHtml(card[1] || '')}</p>${card[2] ? `<p>${escapeHtml(card[2])}</p>` : ''}</article>`).join('');
      return `<section class="section"><div class="container"><h2 class="section-title">${escapeHtml(section.title)}</h2><p class="section-sub">${escapeHtml(section.subtitle || '')}</p><div class="grid-3">${cards}</div></div></section>`;
    }).join('');
  }


  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 2800);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeColor(hex, fallback) {
    return /^#[0-9a-fA-F]{6}$/.test(hex || '') ? hex : fallback;
  }

  function safeImageSource(value) {
    const source = String(value || '');
    return /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(source) ? source : '';
  }

  function isDarkColor(hex) {
    const clean = safeColor(hex, '#ffffff').slice(1);
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.5;
  }

  function computeDerivedColors(colors) {
    const bg = safeColor(colors.bg, '#ffffff');
    const dark = isDarkColor(bg);
    return {
      primary: safeColor(colors.primary, '#4f46e5'),
      bg,
      text: safeColor(colors.text, dark ? '#f8fafc' : '#0f172a'),
      surface: dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.035)',
      border: dark ? 'rgba(255,255,255,0.12)' : 'rgba(15,23,42,0.1)',
      muted: dark ? 'rgba(248,250,252,0.72)' : 'rgba(15,23,42,0.68)'
    };
  }

  function buildSiteHTML(siteState, { editable = false } = {}) {
    const c = computeDerivedColors(siteState.colors);
    const font = FONT_FAMILIES[siteState.font] || FONT_FAMILIES.clean;
    const radii = RADIUS_VALUES[siteState.radius] || RADIUS_VALUES.rounded;
    const s = siteState.sections;
    const d = siteState.content;
    const editAttr = (key) => (editable ? ` contenteditable="true" data-edit="${key}"` : '');

    const navHTML = s.nav ? `
  <header class="site-header">
    <div class="container nav-inner">
      <a href="#top" class="logo"${editAttr('brand')}>${escapeHtml(d.brand)}</a>
      <nav class="nav-links" aria-label="Primary">
        ${s.features ? '<a href="#features">Features</a>' : ''}
        ${s.about ? '<a href="#about">About</a>' : ''}
        ${s.testimonials ? '<a href="#reviews">Reviews</a>' : ''}
        ${s.contact ? `<a href="#contact" class="nav-cta">${escapeHtml(d.cta)}</a>` : ''}
      </nav>
    </div>
  </header>` : '';

    const heroVisualHTML = (siteState.heroLayout === 'split' || Boolean(siteState.heroImage)) ? `
      <div class="hero-card">
        ${safeImageSource(siteState.heroImage) ? `<img class="hero-upload-image" src="${escapeHtml(safeImageSource(siteState.heroImage))}" alt="${escapeHtml(d.brand)} featured image" />` : `<div class="hero-emoji">${escapeHtml(d.heroEmoji)}</div>`}
        <p class="hero-caption"${editAttr('heroCaption')}>${escapeHtml(d.heroCaption)}</p>
      </div>` : '';

    const heroHTML = s.hero ? `
  <section id="top" class="hero ${siteState.heroLayout === 'split' ? 'hero-split' : 'hero-centered'}">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="badge"${editAttr('badge')}>${escapeHtml(d.badge)}</span>
        <h1${editAttr('headline')}>${escapeHtml(d.headline)}</h1>
        <p class="hero-sub"${editAttr('subheadline')}>${escapeHtml(d.subheadline)}</p>
        <div class="hero-actions">
          <a href="#contact" class="btn-primary"${editAttr('cta')}>${escapeHtml(d.cta)}</a>
          <a href="#features" class="btn-outline"${editAttr('secondaryCta')}>${escapeHtml(d.secondaryCta)}</a>
        </div>
      </div>${heroVisualHTML}
    </div>
  </section>` : '';

    const featuresHTML = s.features ? `
  <section id="features" class="section">
    <div class="container">
      <h2 class="section-title"${editAttr('featuresTitle')}>${escapeHtml(d.featuresTitle)}</h2>
      <div class="grid-3">
        ${(d.features || []).map((f, i) => `
        <article class="card">
          <div class="card-icon">${escapeHtml(f.icon)}</div>
          <h3${editAttr(`features.${i}.title`)}>${escapeHtml(f.title)}</h3>
          <p${editAttr(`features.${i}.desc`)}>${escapeHtml(f.desc)}</p>
        </article>`).join('')}
      </div>
    </div>
  </section>` : '';

    const aboutHTML = s.about ? `
  <section id="about" class="section section-alt">
    <div class="container narrow">
      <h2 class="section-title"${editAttr('aboutTitle')}>${escapeHtml(d.aboutTitle)}</h2>
      <p class="about-body"${editAttr('aboutText')}>${escapeHtml(d.aboutText)}</p>
    </div>
  </section>` : '';

    const testimonialsHTML = s.testimonials ? `
  <section id="reviews" class="section">
    <div class="container">
      <h2 class="section-title"${editAttr('testimonialsTitle')}>${escapeHtml(d.testimonialsTitle)}</h2>
      <div class="grid-2">
        ${(d.testimonials || []).map((t, i) => `
        <blockquote class="card quote-card">
          <p class="quote-text"${editAttr(`testimonials.${i}.quote`)}>“${escapeHtml(t.quote)}”</p>
          <footer class="quote-author"${editAttr(`testimonials.${i}.author`)}>— ${escapeHtml(t.author)}</footer>
        </blockquote>`).join('')}
      </div>
    </div>
  </section>` : '';

    const contactHTML = s.contact ? `
  <section id="contact" class="section section-alt">
    <div class="container narrow">
      <h2 class="section-title"${editAttr('contactTitle')}>${escapeHtml(d.contactTitle)}</h2>
      <p class="section-sub"${editAttr('contactSubtitle')}>${escapeHtml(d.contactSubtitle)}</p>
      <form class="contact-form" onsubmit="event.preventDefault(); document.getElementById('form-thanks').style.display='block'; this.reset();">
        <div class="form-row">
          <input type="text" placeholder="Your Name" required aria-label="Your Name" />
          <input type="email" placeholder="Your Email" required aria-label="Your Email" />
        </div>
        <textarea rows="4" placeholder="How can we help?" required aria-label="Message"></textarea>
        <button type="submit" class="btn-primary">Send Message</button>
        <p id="form-thanks" class="form-thanks">This is a preview form. Connect a form endpoint before publishing to receive messages.</p>
      </form>
    </div>
  </section>` : '';

    const footerHTML = s.footer ? `
  <footer class="site-footer">
    <div class="container footer-inner">
      <strong${editAttr('brand')}>${escapeHtml(d.brand)}</strong>
      <span${editAttr('footerNote')}>© ${new Date().getFullYear()} ${escapeHtml(d.footerNote)}</span>
    </div>
  </footer>` : '';

    const editorBridge = editable ? `
  <style>
    [contenteditable="true"] {
      outline: 1px dashed transparent;
      border-radius: 4px;
      transition: outline-color 0.15s ease, background-color 0.15s ease;
    }
    [contenteditable="true"]:hover {
      outline-color: ${c.primary};
    }
    [contenteditable="true"]:focus {
      outline: 2px solid ${c.primary};
      background-color: rgba(79, 70, 229, 0.06);
    }
  </style>
  <script>
    document.addEventListener('input', function (e) {
      var target = e.target;
      if (!target || !target.dataset || !target.dataset.edit) return;
      var val = target.textContent.replace(/^["“]|["”]$/g, '').replace(/^—\\s*/, '');
      window.parent.postMessage({
        type: 'sitecraft-inline-edit',
        field: target.dataset.edit,
        value: val
      }, '*');
    });
  </script>` : '';

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(siteState.seo?.title || d.brand)}</title>
  <meta name="description" content="${escapeHtml(siteState.seo?.description || d.subheadline || '')}" />
  <meta property="og:title" content="${escapeHtml(siteState.seo?.title || d.brand)}" />
  <meta property="og:description" content="${escapeHtml(siteState.seo?.description || d.subheadline || '')}" />
  <style>
    :root {
      --primary: ${c.primary};
      --bg: ${c.bg};
      --text: ${c.text};
      --surface: ${c.surface};
      --border: ${c.border};
      --muted: ${c.muted};
      --card-radius: ${radii.card};
      --btn-radius: ${radii.button};
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: ${font};
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .container {
      width: 100%;
      max-width: 1080px;
      margin: 0 auto;
      padding: 0 24px;
    }
    .narrow { max-width: 720px; }
    .site-header {
      position: sticky;
      top: 0;
      z-index: 10;
      background: var(--bg);
      border-bottom: 1px solid var(--border);
    }
    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 16px;
      padding-bottom: 16px;
      gap: 16px;
    }
    .logo {
      font-weight: 800;
      font-size: 1.15rem;
      color: var(--text);
      text-decoration: none;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 20px;
      flex-wrap: wrap;
    }
    .nav-links a {
      text-decoration: none;
      color: var(--muted);
      font-weight: 500;
      font-size: 0.95rem;
    }
    .nav-links a:hover { color: var(--text); }
    .nav-cta {
      background: var(--primary);
      color: #fff !important;
      padding: 8px 16px;
      border-radius: var(--btn-radius);
    }
    .hero { padding: 80px 0 72px; }
    .hero-centered .hero-grid {
      text-align: center;
      max-width: 760px;
      margin: 0 auto;
    }
    .hero-centered .hero-actions { justify-content: center; }
    .hero-split .hero-grid {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      align-items: center;
      gap: 40px;
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      background: var(--surface);
      border: 1px solid var(--border);
      font-size: 0.85rem;
      font-weight: 600;
      margin-bottom: 18px;
    }
    h1 {
      margin: 0 0 18px;
      font-size: clamp(2.1rem, 4.5vw, 3.4rem);
      line-height: 1.14;
      letter-spacing: -0.02em;
    }
    .hero-sub {
      margin: 0 0 28px;
      font-size: 1.12rem;
      color: var(--muted);
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .btn-primary, .btn-outline {
      display: inline-block;
      padding: 13px 24px;
      border-radius: var(--btn-radius);
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      font-size: 1rem;
      border: 2px solid transparent;
      font-family: inherit;
    }
    .btn-primary {
      background: var(--primary);
      color: #fff;
    }
    .btn-outline {
      border-color: var(--border);
      color: var(--text);
      background: transparent;
    }
    .hero-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--card-radius);
      padding: 48px 28px;
      text-align: center;
    }
    .hero-upload-image { width:100%; max-height:390px; object-fit:cover; border-radius:var(--card-radius); display:block; }
    .hero-emoji { font-size: 4.5rem; line-height: 1; margin-bottom: 14px; }
    .hero-caption { margin: 0; color: var(--muted); font-weight: 500; }
    .section { padding: 68px 0; }
    .section-alt { background: var(--surface); }
    .section-title {
      margin: 0 0 32px;
      font-size: clamp(1.6rem, 3vw, 2.2rem);
      text-align: center;
    }
    .section-sub {
      margin: -18px auto 28px;
      text-align: center;
      color: var(--muted);
    }
    .grid-3 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 20px;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
    }
    .card {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: var(--card-radius);
      padding: 26px;
    }
    .section .card { background: var(--surface); }
    .card-icon { font-size: 1.8rem; margin-bottom: 10px; }
    .card h3 { margin: 0 0 8px; font-size: 1.15rem; }
    .card p { margin: 0; color: var(--muted); font-size: 0.97rem; }
    .about-body {
      margin: 0;
      font-size: 1.1rem;
      text-align: center;
      color: var(--muted);
    }
    .quote-card { margin: 0; }
    .quote-text { font-size: 1.05rem; margin: 0 0 12px !important; color: var(--text) !important; }
    .quote-author { font-size: 0.9rem; font-weight: 600; color: var(--muted); }
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }
    .contact-form input, .contact-form textarea {
      width: 100%;
      padding: 12px 14px;
      border-radius: var(--btn-radius);
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--text);
      font-family: inherit;
      font-size: 1rem;
    }
    .form-thanks {
      display: none;
      margin: 6px 0 0;
      color: var(--primary);
      font-weight: 600;
      text-align: center;
    }
    .site-footer {
      border-top: 1px solid var(--border);
      padding: 28px 0;
      font-size: 0.9rem;
      color: var(--muted);
    }
    .footer-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }
    @media (max-width: 760px) {
      .hero-split .hero-grid { grid-template-columns: 1fr; text-align: center; }
      .hero-split .hero-actions { justify-content: center; }
      .form-row { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>${navHTML}${heroHTML}${featuresHTML}${aboutHTML}${testimonialsHTML}${contactHTML}${buildExtraSectionsHTML()}${footerHTML}${editorBridge}
</body>
</html>`;
  }

  function renderPreview() {
    els.previewFrame.srcdoc = buildSiteHTML(state, { editable: true });
  }

  function syncControlsFromState() {
    els.colorPrimary.value = safeColor(state.colors.primary, '#4f46e5');
    els.colorBg.value = safeColor(state.colors.bg, '#ffffff');
    els.colorText.value = safeColor(state.colors.text, '#0f172a');
    els.selectFont.value = state.font;
    els.selectRadius.value = state.radius;

    document.querySelectorAll('#theme-presets .preset-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.preset === state.preset);
    });
    document.querySelectorAll('[data-hero-layout]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.heroLayout === state.heroLayout);
    });

    els.inputBrand.value = state.content.brand;
    els.inputBadge.value = state.content.badge;
    els.inputHeadline.value = state.content.headline;
    els.inputSubheadline.value = state.content.subheadline;
    els.inputCta.value = state.content.cta;
    els.inputAboutTitle.value = state.content.aboutTitle;
    els.inputAboutText.value = state.content.aboutText;

    els.toggleNav.checked = state.sections.nav;
    els.toggleHero.checked = state.sections.hero;
    els.toggleFeatures.checked = state.sections.features;
    els.toggleAbout.checked = state.sections.about;
    els.toggleTestimonials.checked = state.sections.testimonials;
    els.toggleContact.checked = state.sections.contact;
    els.toggleFooter.checked = state.sections.footer;

    els.aiModePill.textContent = 'AI Studio · Local + Server';
  }

  function extractBrandFromPrompt(prompt) {
    const match = prompt.match(/(?:called|named)\s+([A-Za-z0-9&'\s]{2,28}?)(?=\s+(?:with|in|for|that|and)|[,.!?]|$)/i);
    if (match && match[1]) {
      return match[1].trim().replace(/\b\w/g, (ch) => ch.toUpperCase());
    }
    return null;
  }

  function detectPromptOverrides(prompt) {
    const lower = prompt.toLowerCase();
    const overrides = {};

    if (lower.includes('dark') || lower.includes('neon') || lower.includes('night')) {
      overrides.preset = 'dark';
    } else if (lower.includes('pastel') || lower.includes('soft') || lower.includes('pink')) {
      overrides.preset = 'pastel';
    } else if (lower.includes('warm') || lower.includes('cozy') || lower.includes('brown') || lower.includes('earthy')) {
      overrides.preset = 'warm';
    } else if (lower.includes('minimal') || lower.includes('clean') || lower.includes('modern')) {
      overrides.preset = 'modern';
    }

    const colorMap = {
      blue: '#2563eb',
      indigo: '#4f46e5',
      purple: '#7c3aed',
      pink: '#db2777',
      red: '#dc2626',
      orange: '#ea580c',
      brown: '#92400e',
      green: '#059669',
      teal: '#0d9488'
    };
    for (const [name, hex] of Object.entries(colorMap)) {
      if (lower.includes(name)) {
        overrides.primaryColor = hex;
        break;
      }
    }
    return overrides;
  }

  function generateWithBuiltInAI(prompt) {
    const lower = prompt.toLowerCase();
    const blueprint = INDUSTRY_BLUEPRINTS.find((bp) =>
      bp.match.some((kw) => lower.includes(kw))
    );

    const next = clone(DEFAULT_STATE);
    if (blueprint) {
      next.preset = blueprint.preset;
      next.heroLayout = blueprint.heroLayout;
      const presetCfg = THEME_PRESETS[blueprint.preset];
      next.colors = { primary: presetCfg.primary, bg: presetCfg.bg, text: presetCfg.text };
      next.font = presetCfg.font;
      next.radius = presetCfg.radius;
      next.content = { ...next.content, ...clone(blueprint.content) };
    } else {
      const words = prompt.replace(/[^\w\s&'-]/g, '').trim();
      const shortTopic = words.length > 0 ? words.slice(0, 48) : 'Your Next Big Idea';
      next.content.brand = extractBrandFromPrompt(prompt) || 'NovaCraft';
      next.content.badge = '✨ Custom Designed for You';
      next.content.headline = `Welcome to ${next.content.brand}`;
      next.content.subheadline = `A thoughtful, easy-to-navigate website built around: "${shortTopic}". Customize any color, text, or section in seconds.`;
      next.content.heroEmoji = '✨';
    }

    const customBrand = extractBrandFromPrompt(prompt);
    if (customBrand) {
      next.content.brand = customBrand;
    }

    const overrides = detectPromptOverrides(prompt);
    if (overrides.preset) {
      const p = THEME_PRESETS[overrides.preset];
      next.preset = overrides.preset;
      next.colors = { primary: p.primary, bg: p.bg, text: p.text };
      next.font = p.font;
      next.radius = p.radius;
    }
    if (overrides.primaryColor) {
      next.colors.primary = overrides.primaryColor;
    }

    return next;
  }

  async function generateWithGeminiAPI(prompt) {
    const response = await fetch('/api/generate', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({prompt}) });
    if (!response.ok) throw new Error('Secure AI backend unavailable');
    const payload = await response.json();
    if (!payload || !payload.site) throw new Error('Invalid AI response');
    const ai = payload.site;
    const next = clone(state);
    const presetName = THEME_PRESETS[ai.preset] ? ai.preset : 'modern';
    const presetCfg = THEME_PRESETS[presetName];
    next.preset = presetName;
    next.colors = { primary:safeColor(ai.primaryColor,presetCfg.primary), bg:presetCfg.bg, text:presetCfg.text };
    next.font = presetCfg.font; next.radius = presetCfg.radius;
    next.heroLayout = ai.heroLayout === 'split' ? 'split' : 'centered';
    const c = next.content;
    ['brand','badge','headline','subheadline','cta','heroEmoji','heroCaption','featuresTitle','aboutTitle','aboutText','contactTitle','contactSubtitle'].forEach(k=>{if(typeof ai[k]==='string' && ai[k].trim()) c[k]=ai[k];});
    if (Array.isArray(ai.features) && ai.features.length) c.features = ai.features.slice(0,4);
    return next;
  }

  async function handleGenerate(promptText) {
    const prompt = promptText.trim();
    if (!prompt) {
      showToast('Please describe the website you want first!');
      els.promptInput.focus();
      return;
    }

    els.btnGenerate.disabled = true;
    els.btnGenerate.textContent = 'Designing...';

    try {
      try {
        state = await generateWithGeminiAPI(prompt);
        showToast('✨ Generated with secure server-side Gemini AI.');
      } catch {
        await new Promise((r) => setTimeout(r, 250));
        state = generateWithBuiltInAI(prompt);
        showToast('Designed with the built-in blueprint engine. Start the optional backend for generative AI.');
      }

      saveState();
      syncControlsFromState();
      renderPreview();
    } finally {
      els.btnGenerate.disabled = false;
      els.btnGenerate.textContent = 'Design with AI';
    }
  }

  function downloadWebsite() {
    const cleanHTML = buildSiteHTML(state, { editable: false });
    const slug = (state.content.brand || 'my-website')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'my-website';

    const blob = new Blob([cleanHTML], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${slug}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${slug}.html`);
  }

  function bindEvents() {
    // AI Prompt
    els.promptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleGenerate(els.promptInput.value);
    });

    // Quick idea chips
    document.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const prompt = chip.dataset.prompt || '';
        els.promptInput.value = prompt;
        handleGenerate(prompt);
      });
    });

    // Sidebar Tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        document.querySelectorAll('.tab-panel').forEach((panel) => {
          panel.classList.toggle('active', panel.id === `tab-${target}`);
        });
      });
    });

    // Device Switcher
    document.querySelectorAll('.device-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const device = btn.dataset.device;
        document.querySelectorAll('.device-btn').forEach((b) => b.classList.toggle('active', b === btn));
        els.previewWrapper.className = `preview-frame-wrapper ${device}`;
      });
    });

    // Theme Presets
    document.querySelectorAll('#theme-presets .preset-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.preset;
        const p = THEME_PRESETS[key];
        if (!p) return;
        state.preset = key;
        state.colors = { primary: p.primary, bg: p.bg, text: p.text };
        state.font = p.font;
        state.radius = p.radius;
        saveState();
        syncControlsFromState();
        renderPreview();
      });
    });

    // Color pickers
    const onColorChange = () => {
      state.colors.primary = els.colorPrimary.value;
      state.colors.bg = els.colorBg.value;
      state.colors.text = els.colorText.value;
      saveState();
      renderPreview();
    };
    els.colorPrimary.addEventListener('input', onColorChange);
    els.colorBg.addEventListener('input', onColorChange);
    els.colorText.addEventListener('input', onColorChange);

    // Font & Radius
    els.selectFont.addEventListener('change', () => {
      state.font = els.selectFont.value;
      saveState();
      renderPreview();
    });
    els.selectRadius.addEventListener('change', () => {
      state.radius = els.selectRadius.value;
      saveState();
      renderPreview();
    });

    // Hero Layout
    document.querySelectorAll('[data-hero-layout]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.heroLayout = btn.dataset.heroLayout;
        saveState();
        syncControlsFromState();
        renderPreview();
      });
    });

    // Text inputs
    const textBindings = [
      [els.inputBrand, 'brand'],
      [els.inputBadge, 'badge'],
      [els.inputHeadline, 'headline'],
      [els.inputSubheadline, 'subheadline'],
      [els.inputCta, 'cta'],
      [els.inputAboutTitle, 'aboutTitle'],
      [els.inputAboutText, 'aboutText']
    ];
    textBindings.forEach(([inputEl, key]) => {
      inputEl.addEventListener('input', () => {
        state.content[key] = inputEl.value;
        saveState();
        clearTimeout(syncFromInputTimer);
        syncFromInputTimer = setTimeout(renderPreview, 120);
      });
    });

    // Section toggles
    const sectionBindings = [
      [els.toggleNav, 'nav'],
      [els.toggleHero, 'hero'],
      [els.toggleFeatures, 'features'],
      [els.toggleAbout, 'about'],
      [els.toggleTestimonials, 'testimonials'],
      [els.toggleContact, 'contact'],
      [els.toggleFooter, 'footer']
    ];
    sectionBindings.forEach(([toggleEl, key]) => {
      toggleEl.addEventListener('change', () => {
        state.sections[key] = toggleEl.checked;
        saveState();
        renderPreview();
      });
    });

    // Reset
    els.btnReset.addEventListener('click', () => {
      state = clone(DEFAULT_STATE);
      saveState();
      syncControlsFromState();
      renderPreview();
      showToast('Template reset to default');
    });

    // View Code & Download
    els.btnViewCode.addEventListener('click', () => {
      els.codeOutput.textContent = buildSiteHTML(state, { editable: false });
      els.codeModal.classList.remove('hidden');
    });
    els.btnCopyCode.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(els.codeOutput.textContent);
        showToast('Code copied to clipboard!');
      } catch {
        showToast('Select the code and press Ctrl+C to copy');
      }
    });
    els.btnDownload.addEventListener('click', downloadWebsite);
    els.btnModalDownload.addEventListener('click', downloadWebsite);

    // Pro tools and project controls
    els.btnProTools.addEventListener('click', () => {
      document.getElementById('seo-title').value = state.seo?.title || `${state.content.brand} | Official Website`;
      document.getElementById('seo-description').value = state.seo?.description || state.content.subheadline || '';
      document.getElementById('hero-image-status').textContent = state.heroImage ? 'Hero image is embedded in this project.' : 'No hero image selected';
      renderExtraSectionsList(); els.proToolsModal.classList.remove('hidden');
    });
    els.btnUndo.addEventListener('click', () => restoreHistory(historyIndex - 1));
    els.btnRedo.addEventListener('click', () => restoreHistory(historyIndex + 1));
    document.getElementById('btn-export-project').addEventListener('click', exportProject);
    document.getElementById('project-import').addEventListener('change', e => { if (e.target.files[0]) importProject(e.target.files[0]); e.target.value=''; });
    document.getElementById('btn-save-seo').addEventListener('click', () => {
      state.seo = { title: document.getElementById('seo-title').value.trim(), description: document.getElementById('seo-description').value.trim() };
      saveState(); renderPreview(); showToast('SEO metadata applied to exported website.');
    });
    document.getElementById('hero-image-upload').addEventListener('change', e => {
      const file = e.target.files[0]; if (!file) return;
      if (file.size > 3 * 1024 * 1024) { showToast('Choose an image under 3 MB.'); e.target.value=''; return; }
      const reader = new FileReader(); reader.onload = () => { state.heroImage = reader.result; saveState(); renderPreview(); document.getElementById('hero-image-status').textContent = `${file.name} embedded`; showToast('Hero image added.'); }; reader.readAsDataURL(file);
    });
    document.getElementById('btn-remove-hero-image').addEventListener('click', () => { state.heroImage=''; saveState(); renderPreview(); document.getElementById('hero-image-status').textContent='No hero image selected'; });
    document.querySelectorAll('[data-add-section]').forEach(btn => btn.addEventListener('click', () => addExtraSection(btn.dataset.addSection)));
    document.getElementById('extra-sections-list').addEventListener('input', e => {
      const el=e.target, sectionIndex=Number(el.dataset.sectionIndex);
      if (!Number.isInteger(sectionIndex) || !state.extraSections[sectionIndex]) return;
      if (el.dataset.extraField) state.extraSections[sectionIndex][el.dataset.extraField]=el.value;
      if (el.dataset.extraCardField !== undefined) {
        const cardIndex=Number(el.dataset.cardIndex), fieldIndex=Number(el.dataset.extraCardField);
        const card=state.extraSections[sectionIndex].cards?.[cardIndex];
        if (card) card[fieldIndex]=el.value;
      }
      saveState(); clearTimeout(renderExtraSectionsList._previewTimer);
      renderExtraSectionsList._previewTimer=setTimeout(renderPreview, 180);
    });
    document.getElementById('extra-sections-list').addEventListener('click', e => {
      const remove=e.target.closest('[data-remove-section]'); const move=e.target.closest('[data-move-section]');
      if (remove) { state.extraSections.splice(Number(remove.dataset.removeSection),1); saveState(); renderPreview(); renderExtraSectionsList(); }
      if (move) { const i=Number(move.dataset.moveSection), j=i+Number(move.dataset.direction); if(j>=0&&j<state.extraSections.length){ [state.extraSections[i],state.extraSections[j]]=[state.extraSections[j],state.extraSections[i]]; saveState(); renderPreview(); renderExtraSectionsList(); } }
    });
    document.addEventListener('keydown', e => { if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='z') { e.preventDefault(); restoreHistory(historyIndex-1); } if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='y') { e.preventDefault(); restoreHistory(historyIndex+1); } });

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.closeModal)?.classList.add('hidden');
      });
    });
    [els.codeModal, els.proToolsModal].forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    });

    // Inline editing sync from iframe
    window.addEventListener('message', (e) => {
      if (!e.data || e.data.type !== 'sitecraft-inline-edit') return;
      const { field, value } = e.data;
      const parts = String(field).split('.');
      if (parts.length === 1 && parts[0] in state.content) {
        state.content[parts[0]] = value;
      } else if (parts.length === 3 && Array.isArray(state.content[parts[0]])) {
        const idx = Number(parts[1]);
        if (state.content[parts[0]][idx]) {
          state.content[parts[0]][idx][parts[2]] = value;
        }
      }
      saveState();
      syncControlsFromState();
    });
  }

  bindEvents();
  syncControlsFromState();
  renderPreview();
  renderExtraSectionsList();
  updateHistoryButtons();
})();