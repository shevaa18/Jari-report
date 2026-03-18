/* ============================
   Jari Investment Landscape Report
   Interactive Logic + Data
   ============================ */

(function() {
  'use strict';

  // ============================================
  // DATA: Comparable Companies — post-2018 raises only, prioritizing 2024-2026
  // ============================================
  const companies = [
    { name: "Hayi", flag: "🇦🇪", country: "UAE", region: "mena", founded: 2020, funding: "$325K pre-seed (2021) + Seed (2024)", fundingNote: "MENA's only funded neighborhood app. Plus VC led seed.", dealUrl: "https://www.wamda.com/2024/02/social-app-hayi-raises-undisclosed-seed-round" },
    { name: "Shuru", flag: "🇮🇳", country: "India", region: "asia", founded: 2021, funding: "$3.37M Series A (2025)", fundingNote: "KRAFTON + Omidyar Network. 10M+ installs, 2M MAU.", dealUrl: "https://economictimes.com/tech/technology/krafton-india-backs-hyperlocal-community-app-shuru/articleshow/121334456.cms" },
    { name: "Community Wolf", flag: "🇿🇦", country: "South Africa", region: "other", founded: 2024, funding: "~$440K Seed (2024)", fundingNote: "Neighborhood safety network. Acquired Namola.", dealUrl: "" },
    { name: "Hoplr", flag: "🇧🇪", country: "Belgium", region: "europe", founded: 2014, funding: "€2M Series A (2021) + €1M 4th round (2023)", fundingNote: "GovTech B2B model — 150+ local government contracts.", dealUrl: "https://blog.hoplr.com/en/third-capital-round/" },
    { name: "Neighbourly (UK)", flag: "🇬🇧", country: "UK", region: "europe", founded: 2014, funding: "£3M Series A (2022)", fundingNote: "Corporate-community ESG platform. B Corp.", dealUrl: "https://blog.neighbourly.com/neighbourly-raises-3m-series-a-investment" },
    { name: "Peanut", flag: "🇬🇧", country: "UK", region: "europe", founded: 2017, funding: "$5M Pre-A (2019) + $12M Series A (2020)", fundingNote: "Community for women/mothers. $21.8M total.", dealUrl: "https://techcrunch.com/2020/05/05/social-network-for-women-peanut-raises-12m-series-a-amid-pandemic/" },
    { name: "Nebenan.de", flag: "🇩🇪", country: "Germany", region: "europe", founded: 2015, funding: "€16M Series A (2018) + Burda majority (2020)", fundingNote: "Burda Media now majority shareholder. ~€25M total.", dealUrl: "https://www.eu-startups.com/2018/03/neighbourhood-network-nebenan-de-secures-e16-million-for-the-european-expansion/" },
    { name: "Hoodline", flag: "🇺🇸", country: "USA", region: "usa", founded: 2014, funding: "$10M Series A (2018)", fundingNote: "AI hyperlocal news. Innovation Endeavors + Sound Ventures.", dealUrl: "https://techcrunch.com/2018/09/10/hoodline-raises-10m-for-its-hyper-local-automated-data-newswire/" },
    { name: "Nextdoor", flag: "🇺🇸", country: "USA", region: "usa", founded: 2008, funding: "$170M growth (2019) → IPO (2021)", fundingNote: "Now public (NYSE: KIND). Total $736M+ pre-IPO.", dealUrl: "https://forgeglobal.com/nextdoor_ipo/" },
    { name: "NextBlock", flag: "🇸🇬", country: "Singapore", region: "asia", founded: 2022, funding: "$375K pre-seed (2023)", fundingNote: "SE Asia neighborhood app. Very early stage.", dealUrl: "" },
  ];

  // ============================================
  // DATA: Funding deals — 2012+ only
  // ============================================
  const fundingDeals = [
    { company: "Nextdoor", date: "2012-07-24", amount: 18.67, region: "usa", round: "Series C" },
    { company: "Nextdoor", date: "2013-02-12", amount: 21.67, region: "usa", round: "Series D" },
    { company: "Nextdoor", date: "2013-10-29", amount: 60, region: "usa", round: "Series E" },
    { company: "Streetlife", date: "2012-01-01", amount: 1.04, region: "europe", round: "Seed" },
    { company: "Streetlife", date: "2013-07-30", amount: 0.936, region: "europe", round: "Seed Ext." },
    { company: "Neighborland", date: "2012-01-01", amount: 1.2, region: "usa", round: "Seed" },
    { company: "Nabo", date: "2014-12-01", amount: 1.8, region: "asia", round: "Seed" },
    { company: "Nebenan.de", date: "2016-07-18", amount: 6.12, region: "europe", round: "Seed II" },
    { company: "Nebenan.de", date: "2018-03-21", amount: 19.7, region: "europe", round: "Series A" },
    { company: "Hoplr", date: "2016-01-01", amount: 0.5, region: "europe", round: "Seed" },
    { company: "Hoplr", date: "2021-03-09", amount: 2.42, region: "europe", round: "Series A" },
    { company: "Hoplr", date: "2023-03-22", amount: 1.09, region: "europe", round: "4th Round" },
    { company: "Hayi", date: "2021-11-21", amount: 0.325, region: "mena", round: "Pre-Seed" },
    { company: "Hayi", date: "2024-02-28", amount: 0.8, region: "mena", round: "Seed" },
    { company: "Peanut", date: "2017-12-18", amount: 2.7, region: "europe", round: "Seed" },
    { company: "Peanut", date: "2019-11-14", amount: 5, region: "europe", round: "Pre-Series A" },
    { company: "Peanut", date: "2020-05-05", amount: 12, region: "europe", round: "Series A" },
    { company: "Citizen", date: "2016-10-26", amount: 3, region: "usa", round: "Seed" },
    { company: "Citizen", date: "2017-09-19", amount: 12.2, region: "usa", round: "Series A" },
    { company: "Neighbourly UK", date: "2022-05-25", amount: 3.96, region: "europe", round: "Series A" },
    { company: "Hoodline", date: "2018-09-10", amount: 10, region: "usa", round: "Series A" },
    { company: "Shuru", date: "2025-05-22", amount: 3.37, region: "asia", round: "Series A" },
  ];

  // ============================================
  // DATA: MENA Investors (top 12) — with websites
  // ============================================
  const menaInvestors = [
    { name: "Plus VC (+VC)", type: "VC", hq: "Abu Dhabi, UAE", check: "$200K–$2M", portfolio: "Hayi (Seed lead 2024), 250+ startups across 15 countries", note: "Led Hayi's seed — most directly relevant for Jari. Founded by ex-500 Startups MENA team.", website: "https://plus.vc" },
    { name: "STV", type: "VC", hq: "Riyadh, Saudi Arabia", check: "$15.8M avg (up to $250M)", portfolio: "Unifonic, Careem, Sawt AI", note: "Largest MENA VC ($1.4B+ AUM). Backed by Aramco & STC. Key for Series A+ capital.", website: "https://stv.vc" },
    { name: "Impact46", type: "VC", hq: "Riyadh, Saudi Arabia", check: "$2.2M avg", portfolio: "Jahez (22x ROI), Tamara (unicorn), Bonat", note: "First CMA-authorized VC. Strong Saudi focus. Bonat connects local merchants with communities.", website: "https://impact46.sa" },
    { name: "Nama Ventures", type: "VC", hq: "Riyadh, Saudi Arabia", check: "$200K–$1M", portfolio: "Tamara, palm.hr, 47+ companies", note: "Most active Saudi pre-seed/seed VC. Good first institutional check for Saudi community tech.", website: "https://www.namaventures.com" },
    { name: "Flat6Labs (RSP)", type: "Accelerator + VC", hq: "Riyadh / Cairo", check: "$70K–$133K", portfolio: "60+ Saudi startups via Riyadh Seed Program", note: "Most active VC in Saudi for 3 years. 4-month acceleration. SVC-backed.", website: "https://flat6labs.com" },
    { name: "BECO Capital", type: "VC", hq: "Dubai / Saudi Arabia", check: "$500K–$5M (early); $20M avg (growth)", portfolio: "9 exits including 2 unicorns", note: "$820M+ AUM. Pre-seed to pre-IPO full stack. Strong consumer/retail tech mandate.", website: "https://www.becocapital.com" },
    { name: "Wa'ed Ventures", type: "CVC (Aramco)", hq: "Dhahran, Saudi Arabia", check: "Up to $20M", portfolio: "75+ startups, WakeCap, Manafa", note: "$500M fund. 'Social innovation' is 1 of 5 investment pillars. 12-month incubation.", website: "https://waed.net" },
    { name: "Wamda Capital", type: "VC", hq: "Dubai, UAE", check: "$500K–$3M", portfolio: "Souq (→ Amazon), Mumzworld, Tabby", note: "Founded by Aramex founder. Strong community/consumer track record and MENA exits.", website: "https://wamdacapital.com" },
    { name: "Oqal Angel Network", type: "Angel Network", hq: "Riyadh, Saudi Arabia", check: "$50K–$500K", portfolio: "41 marketplace/consumer investments", note: "Saudi Arabia's leading angel network. Most marketplace deals in MENA.", website: "https://oqal.com" },
    { name: "Saudi Venture Capital (SVC)", type: "Government Fund", hq: "Riyadh, Saudi Arabia", check: "Fund-of-funds", portfolio: "800+ startups via 65 funds", note: "$1.2B+ committed. LP in every major Saudi fund. Key validation signal.", website: "https://svc.com.sa" },
    { name: "Sanabil Investments", type: "PIF Subsidiary", hq: "Riyadh, Saudi Arabia", check: "Accelerator + direct", portfolio: "Accelerator batches (500 Global, Orbit)", note: "$3B+ annually. PIF subsidiary. Accelerator programs for MENA market entry.", website: "https://www.sanabil.com" },
    { name: "Shorooq Partners", type: "VC", hq: "Abu Dhabi, UAE", check: "$1M–$10M", portfolio: "Lendo, $100M Presight AI Fund", note: "17 marketplace/consumer investments. Launched $100M AI fund.", website: "https://shorooq.com" },
  ];

  // ============================================
  // DATA: Global Investors (top 10) — with websites
  // ============================================
  const globalInvestors = [
    { name: "Benchmark Capital", type: "VC", hq: "San Francisco, USA", check: "$5M–$25M", portfolio: "Nextdoor (8 rounds), Twitter, Instagram, Snap", note: "Silicon Valley's most storied firm. Earliest and most loyal Nextdoor backer.", website: "https://www.benchmark.com" },
    { name: "Greylock Partners", type: "VC", hq: "Menlo Park, USA", check: "$5M–$50M", portfolio: "Nextdoor (4 rounds), Facebook, LinkedIn, Discord", note: "David Sze thesis: 'specialized social networks will be as large as general ones.'", website: "https://greylock.com" },
    { name: "Lakestar", type: "VC", hq: "Zurich, Switzerland", check: "$1M–$20M", portfolio: "Nebenan.de (3 rounds), Facebook, Spotify, Revolut", note: "First institutional backer of Nebenan.de — invested before product launch.", website: "https://lakestar.com" },
    { name: "BurdaPrincipal Investments", type: "CVC (Media)", hq: "Munich, Germany", check: "€5M–€50M+", portfolio: "Nebenan.de (majority owner), Vinted, Carsome", note: "Germany's largest media group. Took majority control of Nebenan.de across 3 rounds.", website: "https://www.burda.com" },
    { name: "EQT Ventures", type: "VC", hq: "Stockholm, Sweden", check: "€1M–€50M", portfolio: "Peanut (Series A lead), Wolt, Peakon", note: "Uses AI (Motherbrain) to find investments. Led Peanut's community platform round.", website: "https://eqtventures.com" },
    { name: "Index Ventures", type: "VC", hq: "London / San Francisco", check: "$500K–$50M+", portfolio: "Peanut (Pre-A + A), Dropbox, Discord, Revolut", note: "Multi-stage with dedicated seed program (Index Origin). Strong community bet.", website: "https://www.indexventures.com" },
    { name: "Matexi", type: "Corporate (Real Estate)", hq: "Waregem, Belgium", check: "€200K–€2M", portfolio: "Hoplr (all 4 rounds)", note: "Belgium's largest residential developer. Strategic: Hoplr connects Matexi residents.", website: "https://www.matexi.be" },
    { name: "Sequoia Capital", type: "VC", hq: "Menlo Park, USA", check: "$1M–$100M+", portfolio: "Citizen (Series A lead), WhatsApp, Instagram", note: "$85B+ AUM. Has MENA presence via Peak XV. Backed local safety/community platform.", website: "https://www.sequoiacap.com" },
    { name: "True Ventures", type: "VC", hq: "San Francisco, USA", check: "$1M–$5M", portfolio: "Neighborland (Seed), WordPress, Duo Security", note: "Seed-focused with strong community and mission-driven orientation.", website: "https://trueventures.com" },
    { name: "Omidyar Network India", type: "Impact VC", hq: "Bengaluru, India", check: "$1M–$10M", portfolio: "Shuru (Series A), Local Circles", note: "Pierre Omidyar's (eBay) network. Backs community tech that strengthens neighborhoods.", website: "https://www.omidyarnetwork.in" },
  ];

  // ============================================
  // RENDERING: Companies Table — no Status/Relevance, with deal link
  // ============================================
  function renderCompanies(regionFilter) {
    const tbody = document.getElementById('companiesBody');
    if (!tbody) return;

    let filtered = companies;
    if (regionFilter !== 'all') {
      filtered = filtered.filter(c => c.region === regionFilter);
    }

    tbody.innerHTML = filtered.map(c => {
      const linkSvg = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
      const dealLink = c.dealUrl
        ? `<a href="${c.dealUrl}" target="_blank" rel="noopener noreferrer" class="deal-link">${linkSvg} Source</a>`
        : '<span style="font-size:var(--text-xs);color:var(--color-text-muted);">—</span>';
      return `<tr>
        <td><span class="company-name">${c.name}</span></td>
        <td>${c.country}</td>
        <td>${c.founded}</td>
        <td>
          <div>${c.funding}</div>
          ${c.fundingNote ? `<div style="font-size:var(--text-xs);color:var(--color-text-muted);margin-top:2px;">${c.fundingNote}</div>` : ''}
        </td>
        <td>${dealLink}</td>
      </tr>`;
    }).join('');
  }

  // ============================================
  // RENDERING: Investor Cards — with website links
  // ============================================
  function renderInvestorCard(inv) {
    const websiteLink = inv.website
      ? `<a href="${inv.website}" target="_blank" rel="noopener noreferrer" class="investor-website">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          ${inv.website.replace(/https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
        </a>`
      : '';
    return `<div class="investor-card">
      <div class="investor-card-header">
        <span class="investor-name">${inv.name}</span>
        <span class="investor-type-badge">${inv.type}</span>
      </div>
      <div class="investor-meta">
        <span>📍 ${inv.hq}</span>
        <span>💰 ${inv.check}</span>
      </div>
      <div class="investor-detail">${inv.note}</div>
      <div class="investor-portfolio"><strong>Portfolio:</strong> ${inv.portfolio}</div>
      ${websiteLink}
    </div>`;
  }

  function renderInvestors() {
    const menaGrid = document.getElementById('menaInvestorGrid');
    const globalGrid = document.getElementById('globalInvestorGrid');
    if (menaGrid) menaGrid.innerHTML = menaInvestors.map(renderInvestorCard).join('');
    if (globalGrid) globalGrid.innerHTML = globalInvestors.map(renderInvestorCard).join('');
  }

  // ============================================
  // CHARTS
  // ============================================
  function getChartColors() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      text: isDark ? '#8a9b90' : '#4a6055',
      grid: isDark ? '#1a2e24' : '#d4ddd8',
      bg: isDark ? '#0d1612' : '#ffffff',
    };
  }

  let fundingBarChart = null;
  let fundingBubbleChart = null;

  function createFundingByYearChart() {
    const ctx = document.getElementById('fundingByYear');
    if (!ctx) return;

    const colors = getChartColors();
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const barColor = isDark ? '#00CCA3' : '#008060';
    const barColorRecent = isDark ? '#f59e0b' : '#d97706';

    // Data from 2012 onwards only
    const data = {
      labels: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
      datasets: [{
        label: 'Estimated Funding ($M)',
        data: [21.9, 83.6, 4.8, 0.5, 6.6, 5.7, 29.7, 5, 12, 9, 4, 1.1, 0.8, 3.4],
        backgroundColor: function(context) {
          const idx = context.dataIndex;
          if (idx >= 10) return barColorRecent + 'b3';
          return barColor + 'b3';
        },
        borderColor: function(context) {
          const idx = context.dataIndex;
          if (idx >= 10) return barColorRecent;
          return barColor;
        },
        borderWidth: 1,
        borderRadius: 4,
        maxBarThickness: 48,
      }]
    };

    if (fundingBarChart) fundingBarChart.destroy();
    fundingBarChart = new Chart(ctx, {
      type: 'bar',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: colors.bg,
            titleColor: colors.text,
            bodyColor: colors.text,
            borderColor: colors.grid,
            borderWidth: 1,
            padding: 12,
            displayColors: false,
            callbacks: {
              label: function(context) {
                return `$${context.parsed.y}M estimated`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: colors.grid },
            ticks: {
              color: colors.text,
              font: { family: "'Satoshi', sans-serif", size: 11 },
              callback: function(val) { return '$' + val + 'M'; }
            }
          },
          x: {
            grid: { display: false },
            ticks: {
              color: colors.text,
              font: { family: "'Satoshi', sans-serif", size: 11 }
            }
          }
        },
        animation: { duration: 800, easing: 'easeOutQuart' }
      }
    });
  }

  function createFundingTimelineChart() {
    const ctx = document.getElementById('fundingTimeline');
    if (!ctx) return;

    const colors = getChartColors();
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const regionColors = {
      usa: isDark ? '#00CCA3' : '#008060',
      europe: isDark ? '#2B7FFF' : '#0055CC',
      mena: isDark ? '#f59e0b' : '#d97706',
      asia: isDark ? '#a78bfa' : '#7c3aed',
      other: '#6b7280'
    };

    const bubbleData = fundingDeals.map(d => ({
      x: new Date(d.date).getTime(),
      y: d.amount,
      r: Math.max(4, Math.min(30, Math.sqrt(d.amount) * 4)),
      company: d.company,
      round: d.round,
      region: d.region,
      amount: d.amount
    }));

    const regionGroups = {};
    bubbleData.forEach(d => {
      if (!regionGroups[d.region]) regionGroups[d.region] = [];
      regionGroups[d.region].push(d);
    });

    const regionLabels = { usa: 'USA', europe: 'Europe', mena: 'MENA', asia: 'Asia-Pacific' };
    const datasets = Object.keys(regionGroups).map(region => ({
      label: regionLabels[region] || region,
      data: regionGroups[region],
      backgroundColor: regionColors[region] + '99',
      borderColor: regionColors[region],
      borderWidth: 1,
    }));

    if (fundingBubbleChart) fundingBubbleChart.destroy();
    fundingBubbleChart = new Chart(ctx, {
      type: 'bubble',
      data: { datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: colors.bg,
            titleColor: colors.text,
            bodyColor: colors.text,
            borderColor: colors.grid,
            borderWidth: 1,
            padding: 12,
            callbacks: {
              title: function(items) { return items[0].raw.company; },
              label: function(context) {
                const d = context.raw;
                const date = new Date(d.x).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
                return [
                  `${d.round}: $${d.amount < 1 ? (d.amount * 1000).toFixed(0) + 'K' : d.amount.toFixed(1) + 'M'}`,
                  `Date: ${date}`
                ];
              }
            }
          }
        },
        scales: {
          x: {
            type: 'linear',
            min: new Date('2012-01-01').getTime(),
            max: new Date('2026-06-01').getTime(),
            grid: { color: colors.grid },
            ticks: {
              color: colors.text,
              font: { family: "'Satoshi', sans-serif", size: 11 },
              callback: function(val) { return new Date(val).getFullYear(); },
              stepSize: 63072000000
            }
          },
          y: {
            beginAtZero: true,
            grid: { color: colors.grid },
            ticks: {
              color: colors.text,
              font: { family: "'Satoshi', sans-serif", size: 11 },
              callback: function(val) { return '$' + val + 'M'; }
            },
            title: {
              display: true,
              text: 'Deal Size ($M)',
              color: colors.text,
              font: { family: "'Satoshi', sans-serif", size: 12 }
            }
          }
        },
        animation: { duration: 800, easing: 'easeOutQuart' }
      }
    });
  }

  // ============================================
  // HERO MESH ANIMATION (Madinah Cultivator style)
  // ============================================
  function initMesh() {
    const canvas = document.getElementById('meshCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    const PARTICLE_COUNT = 60;
    const CONNECT_DIST = 150;

    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function createParticles() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 2 + 1
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const particleColor = isDark ? '0, 204, 163' : '0, 128, 96';
      const lineColor = isDark ? '0, 204, 163' : '0, 128, 96';

      // Move and draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${particleColor}, 0.5)`;
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECT_DIST) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${0.15 * (1 - dist / CONNECT_DIST)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();
    window.addEventListener('resize', () => { resize(); createParticles(); });
  }

  // ============================================
  // COUNTER ANIMATION
  // ============================================
  function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-count'));
          let current = 0;
          const increment = target / 40;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              el.textContent = target + (target === 27 ? '+' : '');
              clearInterval(timer);
            } else {
              el.textContent = Math.floor(current);
            }
          }, 30);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
  }

  // ============================================
  // THEME TOGGLE
  // ============================================
  function initTheme() {
    // Default to dark theme (Madinah Cultivator style)
    // User can toggle to light via the theme button
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);

    createFundingByYearChart();
    createFundingTimelineChart();
  }

  // ============================================
  // SCROLL TO TOP
  // ============================================
  function initScrollTop() {
    const btn = document.getElementById('scrollTop');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) {
        btn.classList.add('visible');
      } else {
        btn.classList.remove('visible');
      }
    }, { passive: true });
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================
  // ACTIVE NAV LINK
  // ============================================
  function initActiveNav() {
    const sections = document.querySelectorAll('.section, .hero');
    const navLinks = document.querySelectorAll('.nav-links a');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    sections.forEach(s => observer.observe(s));
  }

  // ============================================
  // MOBILE MENU
  // ============================================
  function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const links = document.getElementById('navLinks');
    if (!btn || !links) return;
    btn.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen);
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ============================================
  // SCROLL ANIMATIONS
  // ============================================
  function initScrollAnimations() {
    if (CSS.supports && CSS.supports('animation-timeline', 'scroll()')) return;
    const elements = document.querySelectorAll('.section, .chart-container, .summary-card, .investor-card, .regional-card, .insight-card, .hypothesis-card');
    elements.forEach(el => el.classList.add('fade-in-js'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    elements.forEach(el => observer.observe(el));
  }

  // ============================================
  // FILTERS
  // ============================================
  function initFilters() {
    const regionSelect = document.getElementById('regionFilter');
    if (regionSelect) {
      regionSelect.addEventListener('change', () => {
        renderCompanies(regionSelect.value);
      });
    }
  }

  // ============================================
  // INIT
  // ============================================
  function init() {
    initTheme();
    renderCompanies('all');
    renderInvestors();
    createFundingByYearChart();
    createFundingTimelineChart();
    initScrollTop();
    initActiveNav();
    initMobileMenu();
    initFilters();
    initScrollAnimations();
    initMesh();
    animateCounters();

    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    if (CSS.supports && CSS.supports('animation-timeline', 'scroll()')) {
      document.querySelectorAll('.section, .chart-container, .summary-card, .investor-card, .regional-card, .insight-card, .highlight-card, .hypothesis-card').forEach(el => {
        el.classList.add('fade-in');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();