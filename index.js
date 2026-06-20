/* ==========================================================================
   BLOCKCHAIN & SUPPLY CHAIN DASHBOARD - DYNAMIC INTERACTIVE ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Page Loader Handler
  const pageLoader = document.getElementById('page-loader');
  if (pageLoader) {
    // Add small delay to showcase the luxury loader animation
    setTimeout(() => {
      pageLoader.style.opacity = '0';
      pageLoader.style.visibility = 'hidden';
    }, 1200);
  }

  // 2. Sidebar Navigation Switcher
  const navItems = document.querySelectorAll('.nav-item');
  const panes = document.querySelectorAll('.pane');
  const currentPaneTitle = document.getElementById('current-pane-title');
  const sidebar = document.querySelector('.sidebar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const startPresentationBtn = document.getElementById('start-presentation-btn');

  function switchPane(targetId) {
    // Find active item
    const targetItem = Array.from(navItems).find(item => item.getAttribute('data-target') === targetId);
    if (!targetItem) return;

    // Toggle active state on buttons
    navItems.forEach(item => item.classList.remove('active'));
    targetItem.classList.add('active');

    // Toggle active state on content panes
    panes.forEach(pane => {
      if (pane.id === targetId) {
        pane.classList.add('active');
      } else {
        pane.classList.remove('active');
      }
    });

    // Update Topbar Title
    const label = targetItem.querySelector('.nav-label').textContent;
    currentPaneTitle.textContent = label;

    // Close Mobile Sidebar if open
    sidebar.classList.remove('active');

    // Scroll main window to top
    const container = document.querySelector('.panes-container');
    if (container) container.scrollTop = 0;
  }

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-target');
      switchPane(targetId);
    });
  });

  // Mobile menu hamburger toggle
  if (mobileMenuBtn && sidebar) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('active');
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (sidebar.classList.contains('active') && !sidebar.contains(e.target) && e.target !== mobileMenuBtn) {
        sidebar.classList.remove('active');
      }
    });
  }

  // CTA button from overview to presentation
  if (startPresentationBtn) {
    startPresentationBtn.addEventListener('click', () => {
      switchPane('pane-presenter');
    });
  }


  // 3. Presentation Slide Viewer Engine
  // Hardcoded Slide Database to bypass local file:// CORS security errors
  const slideDatabase = [
    {
      slide_number: 1,
      title: "區塊鏈與供應鏈革新：從「黑盒」到「玻璃盒」",
      badge: "SLIDE 01 / 封面",
      points: [
        "專題報告主題：區塊鏈與供應鏈革新：從「黑盒」到「玻璃盒」",
        "流通科技管理系 ｜ 當數位信任重塑產業生態系",
        "研究核心：探討如何運用分散式帳本重塑供應鏈中的信任、安全與流通效率"
      ]
    },
    {
      slide_number: 2,
      title: "為什麼「溯源」是流通業的惡夢？",
      badge: "SLIDE 02 / 破冰導入",
      points: [
        "🥭 Walmart 芒果實驗（2018）：傳統方式追蹤一批芒果的完整產銷履歷耗時 6 天 18 小時。",
        "期間需翻閱紙本單據、聯絡多個中間商、逐一人工比對資料。",
        "食安危機爆發時，每一分鐘都是商譽的消耗。6天，足以讓整個品牌崩潰。",
        "🎯 課堂提問：如果你是通路經理，發現食安問題卻找不到源頭，這6天你會損失什麼？",
        "商譽損失：品牌信任一夕歸零",
        "庫存損失：全線商品下架與集中銷毀費用",
        "法律責任：連帶民事賠償與行政處罰"
      ]
    },
    {
      slide_number: 3,
      title: "傳統供應鏈的「信任鴻溝」",
      badge: "SLIDE 03 / 痛點分析",
      points: [
        "⚠️ 資訊孤島（Information Silos）：農場、加工廠、物流商各自管理獨立系統，數據格式不一、無法互通，導致資訊嚴重斷層。",
        "📈 長鞭效應（Bullwhip Effect）：末端消費者需求的微小波動，沿供應鏈逐級放大，造成上下游嚴重的庫存失衡與資源浪費。",
        "✍️ 人為竄改與造假風險：數據極度依賴人工傳遞，任何一個環節都可能出現人為誤報或蓄意造假，資訊不透明是管理成本居高不下的主因。"
      ]
    },
    {
      slide_number: 4,
      title: "區塊鏈：不只是虛擬貨幣",
      badge: "SLIDE 04 / 技術本質",
      points: [
        "📓 課堂類比：全班共用一份筆記。想像全班同學共享同一份雲端筆記，若有人偷改自己的版本，所有人的版本對不起來——這份修改自動失效。",
        "兩大核心關鍵特性：",
        "1. 分散式帳本：所有供應鏈參與者共享同一份不可分割的資料記錄，去中心化備份。",
        "2. 不可竄改性：任何已寫入的數據無法被任何單一方面修改或刪除，建立天然的數位信任。"
      ]
    },
    {
      slide_number: 5,
      title: "供應鏈如何「上鏈」？",
      badge: "SLIDE 05 / 數據流程",
      points: [
        "🔍 1. 數據採集：貨物移動時，物聯網(IoT)感測器、RFID或人工掃描自動記錄「誰、何時、在哪裡、做了什麼」。",
        "📦 2. 打包成塊：數據加上時間戳記（Timestamp）與發起方的數位簽章，封裝為不可分割的「區塊」。",
        "🔗 3. 鏈接上鏈：新區塊透過加密演算法計算出的「雜湊值（Hash）」與前一個區塊鏈接，形成不可斷裂的歷史鏈條。",
        "🤝 4. 共識驗證：所有節點透過共識機制（Consensus）確認數據的有效性與順序，單一節點偽造將被即時拒絕。"
      ]
    },
    {
      slide_number: 6,
      title: "智慧合約與流程自動化",
      badge: "SLIDE 06 / 流程優化",
      points: [
        "🤖 什麼是智慧合約（Smart Contract）？預先寫入區塊鏈的程式碼規則：「若滿足條件 A，則自動執行動作 B」。",
        "智慧合約將「條件滿足即自動執行」變為可能，大幅減少繁複的人工對帳與貿易拖欠糾紛。",
        "🚚 實際場景：冷鏈物流車抵達卸貨站，系統自動掃描確認貨況與溫度合規，智慧合約即時觸發開票與付款，尾款秒級結清。"
      ]
    },
    {
      slide_number: 7,
      title: "案例分析 A：IBM Food Trust",
      badge: "SLIDE 07 / 實務案例",
      points: [
        "🏢 IBM Food Trust 聯盟：零售巨頭 Walmart 與 IBM 的實踐案例。",
        "⏳ 溯源時間對比：傳統追蹤方式需要 6 天；導入區塊鏈後，掃碼即時顯示產地履歷僅需 2.2 秒！",
        "💡 精準召回的商業意義：一旦爆發食安危機，無需下架全台所有分店的芒果，只需精準鎖定特定出事農場的特定批次，將損失降到最低。"
      ]
    },
    {
      slide_number: 8,
      title: "案例分析 B：TradeLens",
      badge: "SLIDE 08 / 實務案例",
      points: [
        "🚢 TradeLens 平台：由馬士基(Maersk)與IBM合作推廣的跨國海運貿易無紙化革命。",
        "傳統提單的致命痛點：紙本提單（Bill of Lading）流轉慢、易遺失或偽造，一旦遺失，貨物所有權陷入糾紛，嚴重延誤通關。",
        "區塊鏈解決方案：船東、海關、港口、銀行在同一平台同步查閱不可竄改的數位提單。",
        "顯著成效：降低高達 15–20% 國際運營成本，整體通關流轉時間縮短數天。"
      ]
    },
    {
      slide_number: 9,
      title: "AI + IoT + Blockchain 三位一體",
      badge: "SLIDE 09 / 進階架構",
      points: [
        "🔄 解決「Garbage In, Garbage Out（垃圾進，垃圾出）」的終極解答。",
        "區塊鏈能保證「上鏈後的數據不被修改」，但如何確保「剛錄入時的數據就是真實的」？這需要三層架構整合：",
        "🌐 IoT 感測器（感知層）：溫度、位置、濕度數據自動上傳，消除人工干預與主觀偽造空間。",
        "⛓️ Blockchain（信任層）：數據一旦上鏈即永久存證，並透過智慧合約約束各方行為。",
        "🧠 AI 分析（決策層）：即時預測物流異常、優化庫存調度，實現真正的「自動化信任」與高效運作。"
      ]
    },
    {
      slide_number: 10,
      title: "為什麼區塊鏈還沒全面普及？",
      badge: "SLIDE 10 / 實務挑戰",
      points: [
        "💬 課堂討論：如果你是小型供應商，你願意花錢上鏈，讓家樂福或Walmart等大客戶即時監控你的成本結構與利潤嗎？",
        "面臨的三大痛點挑戰：",
        "1. 導入成本昂貴：中小企業難以承擔初期的基礎建設與硬體感測設備費用。",
        "2. 標準化缺乏：各巨頭推廣的區塊鏈平台互不相容，形成了新的鏈上「資訊孤島」。",
        "3. 隱私與法律空白：數據主權歸屬界限模糊，智慧合約在各國的法律效力與爭端仲裁仍待完善。"
      ]
    }
  ];

  let currentSlideIndex = 0; // 0-indexed corresponding to slideDatabase
  const activeSlideImg = document.getElementById('active-slide-img');
  const slideTitleBar = document.getElementById('slide-title-bar');
  const prevSlideBtn = document.getElementById('prev-slide-btn');
  const nextSlideBtn = document.getElementById('next-slide-btn');
  const dotsContainer = document.getElementById('dots-container');
  const slideContentTitle = document.getElementById('slide-content-title');
  const slideBadgeNum = document.getElementById('slide-badge-num');
  const slidePointsContainer = document.getElementById('slide-points-container');
  const outlineNavList = document.getElementById('outline-nav-list');
  const slideFullscreenBtn = document.getElementById('slide-fullscreen-btn');
  const slideLoader = document.getElementById('slide-loader');

  // Initialize Outline links
  function initOutline() {
    if (!outlineNavList) return;
    outlineNavList.innerHTML = '';
    slideDatabase.forEach((slide, index) => {
      const btn = document.createElement('button');
      btn.className = `outline-nav-item ${index === currentSlideIndex ? 'active' : ''}`;
      btn.textContent = `${index + 1}. ${slide.title}`;
      btn.addEventListener('click', () => {
        goToSlide(index);
      });
      outlineNavList.appendChild(btn);
    });
  }

  // Initialize indicator dots
  function initDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    slideDatabase.forEach((_, index) => {
      const dot = document.createElement('span');
      dot.className = `slide-dot ${index === currentSlideIndex ? 'active' : ''}`;
      dot.addEventListener('click', () => {
        goToSlide(index);
      });
      dotsContainer.appendChild(dot);
    });
  }

  // Render current slide state
  function renderSlide() {
    const data = slideDatabase[currentSlideIndex];
    if (!data) return;

    // Show image loader spinner
    if (slideLoader) slideLoader.classList.add('active');
    if (activeSlideImg) {
      activeSlideImg.classList.add('loading');
      // Update image source
      activeSlideImg.src = `slides_images/slide${data.slide_number}.png`;
      activeSlideImg.onload = () => {
        if (slideLoader) slideLoader.classList.remove('active');
        activeSlideImg.classList.remove('loading');
      };
    }

    // Update texts
    if (slideTitleBar) slideTitleBar.textContent = `投影片 ${data.slide_number} / ${slideDatabase.length}`;
    if (slideContentTitle) slideContentTitle.textContent = data.title;
    if (slideBadgeNum) slideBadgeNum.textContent = data.badge;

    // Update bullet points list
    if (slidePointsContainer) {
      slidePointsContainer.innerHTML = '';
      data.points.forEach(point => {
        const item = document.createElement('div');
        item.className = 'slide-point-item';
        item.textContent = point;
        slidePointsContainer.appendChild(item);
      });
    }

    // Update Outline nav item highlight
    const outlineItems = document.querySelectorAll('.outline-nav-item');
    outlineItems.forEach((item, idx) => {
      if (idx === currentSlideIndex) {
        item.classList.add('active');
        // Scroll active item into view
        item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        item.classList.remove('active');
      }
    });

    // Update Indicator Dots highlight
    const dots = document.querySelectorAll('.slide-dot');
    dots.forEach((dot, idx) => {
      if (idx === currentSlideIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    // Update Buttons State
    if (prevSlideBtn) prevSlideBtn.disabled = currentSlideIndex === 0;
    if (nextSlideBtn) nextSlideBtn.disabled = currentSlideIndex === slideDatabase.length - 1;
  }

  function goToSlide(index) {
    if (index >= 0 && index < slideDatabase.length) {
      currentSlideIndex = index;
      renderSlide();
    }
  }

  // Bind Buttons Action
  if (prevSlideBtn) {
    prevSlideBtn.addEventListener('click', () => {
      goToSlide(currentSlideIndex - 1);
    });
  }

  if (nextSlideBtn) {
    nextSlideBtn.addEventListener('click', () => {
      goToSlide(currentSlideIndex + 1);
    });
  }

  // Keyboard navigation for presentation
  document.addEventListener('keydown', (e) => {
    // Only trigger if slide pane is active
    const presenterPane = document.getElementById('pane-presenter');
    if (presenterPane && presenterPane.classList.contains('active')) {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        e.preventDefault();
        if (currentSlideIndex < slideDatabase.length - 1) {
          goToSlide(currentSlideIndex + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentSlideIndex > 0) {
          goToSlide(currentSlideIndex - 1);
        }
      }
    }
  });

  // Slide Fullscreen handler
  if (slideFullscreenBtn) {
    slideFullscreenBtn.addEventListener('click', () => {
      const slideFrame = document.querySelector('.slide-frame');
      if (slideFrame) {
        if (!document.fullscreenElement) {
          slideFrame.requestFullscreen().catch(err => {
            console.error(`全螢幕播放失敗: ${err.message}`);
          });
        } else {
          document.exitFullscreen();
        }
      }
    });
  }

  // Init presentation structure
  initOutline();
  initDots();
  renderSlide();


  // 4. Chart.js Renderings
  // Gold color theme helper
  const goldPrimary = '#d4af37';
  const goldLight = '#f5e4a9';
  const goldDark = '#aa771c';
  const goldSubtle = 'rgba(212, 175, 55, 0.2)';

  // Chart 1: Market Size Line Chart
  const ctxMarket = document.getElementById('chart-market-size');
  if (ctxMarket) {
    // Gradient fill setup
    const gradient = ctxMarket.getContext('2d').createLinearGradient(0, 0, 0, 200);
    gradient.addColorStop(0, 'rgba(212, 175, 55, 0.45)');
    gradient.addColorStop(1, 'rgba(212, 175, 55, 0.01)');

    new Chart(ctxMarket, {
      type: 'line',
      data: {
        labels: ['2024', '2025', '2026', '2027', '2028', '2029', '2030'],
        datasets: [{
          label: '全球市場規模 (Billion USD)',
          data: [4.8, 7.1, 10.5, 15.6, 23.2, 34.4, 51.1],
          borderColor: goldPrimary,
          borderWidth: 3,
          backgroundColor: gradient,
          fill: true,
          tension: 0.35,
          pointBackgroundColor: goldPrimary,
          pointBorderColor: '#0b0d12',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            backgroundColor: 'rgba(12, 14, 18, 0.95)',
            titleColor: '#fff',
            bodyColor: goldLight,
            borderColor: goldPrimary,
            borderWidth: 1,
            padding: 10,
            displayColors: false
          }
        },
        scales: {
          x: {
            grid: {
              color: 'rgba(255, 255, 255, 0.05)'
            },
            ticks: {
              color: '#94a3b8',
              font: {
                family: 'Outfit'
              }
            }
          },
          y: {
            grid: {
              color: 'rgba(255, 255, 255, 0.05)'
            },
            ticks: {
              color: '#94a3b8',
              font: {
                family: 'Outfit'
              }
            }
          }
        }
      }
    });
  }

  // Chart 2: Benefit Doughnut Chart
  const ctxBenefits = document.getElementById('chart-benefits');
  if (ctxBenefits) {
    new Chart(ctxBenefits, {
      type: 'doughnut',
      data: {
        labels: ['食品/貨物溯源透明度', '國際物流降本增效', '貿易單據/合約無紙化', '智慧合約對帳自動化'],
        datasets: [{
          data: [35, 25, 20, 20],
          backgroundColor: [
            goldLight,
            goldPrimary,
            goldDark,
            'rgba(212, 175, 55, 0.3)'
          ],
          borderColor: '#12141a',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: '#cbd5e1',
              font: {
                family: 'Outfit',
                size: 11
              },
              boxWidth: 12,
              padding: 12
            }
          },
          tooltip: {
            backgroundColor: 'rgba(12, 14, 18, 0.95)',
            borderColor: goldPrimary,
            borderWidth: 1,
            bodyColor: '#fff',
            callbacks: {
              label: function(context) {
                return ` ${context.label}: ${context.raw}%`;
              }
            }
          }
        },
        cutout: '65%'
      }
    });
  }


  // 5. Simulated Live Blockchain Ledger System
  const blockRowsContainer = document.getElementById('block-rows-container');
  
  // Seed Events List
  const supplyChainEvents = [
    { text: "智慧合約釋放尾款給合作農場 [批次: #MN-202606A]", type: "contract" },
    { text: "冷鏈溫度傳感器回傳異常警報 -2.5°C [已自動修正]", type: "sensor" },
    { text: "關務申報審核通過 - 基隆港海關節點驗證完成", type: "customs" },
    { text: "物流車載追蹤器回報 GPS 經緯度更新 - 抵達五股轉運站", type: "gps" },
    { text: "批發批次打包完成並寫入新區塊 - 建立包裝履歷標記", type: "packaging" },
    { text: "與台北分店完成資產交接 - 智慧產權所有權移轉完成", type: "transfer" },
    { text: "新節點註冊請求獲得多數共識批准 [高雄倉儲節點]", type: "network" }
  ];

  let currentBlockHeight = 485923;

  function generateRandomHash() {
    const chars = '0123456789abcdef';
    let hash = '0x';
    for (let i = 0; i < 16; i++) {
      hash += chars[Math.floor(Math.random() * chars.length)];
    }
    return hash + '...';
  }

  function getFormattedTime() {
    const now = new Date();
    const pad = (n) => n.toString().padStart(2, '0');
    return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  }

  function insertNewBlock(eventText) {
    if (!blockRowsContainer) return;

    currentBlockHeight++;
    const time = getFormattedTime();
    const hash = generateRandomHash();

    const tr = document.createElement('tr');
    tr.className = 'new-block-row';
    tr.innerHTML = `
      <td><strong>#${currentBlockHeight}</strong></td>
      <td>${time}</td>
      <td class="hash-text">${hash}</td>
      <td>${eventText}</td>
      <td><span class="status-badge"><i class="fa-solid fa-circle-check"></i> 驗證完成</span></td>
    `;

    // Prepend to top of the table
    blockRowsContainer.insertBefore(tr, blockRowsContainer.firstChild);

    // Keep table rows limited to 6 for UI cleanliness
    if (blockRowsContainer.children.length > 6) {
      blockRowsContainer.removeChild(blockRowsContainer.lastChild);
    }
  }

  // Seed Initial Blocks on page load
  if (blockRowsContainer) {
    insertNewBlock("區塊鏈主網引導初始化 (Genesis Block Bootstrapped)");
    setTimeout(() => insertNewBlock("Walmart 芒果實驗批次 #WT-083 上鏈追蹤"), 100);
    setTimeout(() => insertNewBlock("智慧提單 (B/L) 經由馬士基节点簽名驗證完成"), 200);

    // Periodically append live simulated block transactions
    setInterval(() => {
      // Pick a random supply chain event
      const randomEvent = supplyChainEvents[Math.floor(Math.random() * supplyChainEvents.length)];
      insertNewBlock(randomEvent.text);
    }, 5000);
  }


  // 6. Video Center Playlist System
  const playlistItems = document.querySelectorAll('.playlist-video-item');
  const mainYoutubeIframe = document.getElementById('main-youtube-iframe');
  const activeVideoHeading = document.getElementById('active-video-heading');

  playlistItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove active class from all
      playlistItems.forEach(card => card.classList.remove('active'));
      // Add to clicked
      item.classList.add('active');

      // Change iframe src and heading title
      const newEmbedUrl = item.getAttribute('data-embed');
      const title = item.getAttribute('data-title');
      
      if (mainYoutubeIframe) {
        mainYoutubeIframe.src = newEmbedUrl;
      }
      
      if (activeVideoHeading) {
        activeVideoHeading.textContent = `播放中：${title}`;
      }
    });
  });

});
