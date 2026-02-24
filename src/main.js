// ============================
// 古代人生 v2 - 主入口
// ============================

import './style.css';
import { GameEngine } from './gameEngine.js';
import { CAREER_PATHS, HEALTH_REMEDIES, PROPERTY_TYPES, ACHIEVEMENTS, CHILD_TRAINING_METHODS, CHILD_TRAITS, FAMILY_LEGACIES, BUSINESS_TYPES } from './gameData.js';
import { createArcheryGame, createHorseRaceGame, createLotteryGame, createPotThrowGame, createPrayerGame, createExamGame } from './minigames.js';

// ---------- DOM ----------
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const screens = { title: $('#title-screen'), birth: $('#birth-screen'), game: $('#game-screen'), death: $('#death-screen') };

let game;
try {
  game = new GameEngine();
  console.log('Game initialized successfully');
} catch (e) {
  console.error('Game initialization failed:', e);
  alert('游戏初始化失败，请检查控制台报错信息: ' + e.message);
}
let activeTab = 'events';

// ---------- Screen Management ----------
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name]?.classList.add('active');
}

// ---------- Toast ----------
function showToast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2000);
}

// ---------- Tab System ----------
$$('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    switchTab(tab);
  });
});

function switchTab(tab) {
  activeTab = tab;
  $$('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${tab}`));
  renderTabContent(tab);
}

function renderTabContent(tab) {
  const char = game.character;
  if (!char) return;
  switch (tab) {
    case 'events': break; // events render on-the-fly
    case 'career': renderCareerTab(); break;
    case 'property': renderPropertyTab(); break;
    case 'family': renderFamilyTab(); break;
    case 'health': renderHealthTab(); break;
    case 'social': renderSocialTab(); break;
    case 'games': renderGamesTab(); break;
    case 'spending': renderSpendingTab(); break;
  }
}

// ---------- Start Game ----------
$('#btn-start').addEventListener('click', () => {
  console.log('Start button clicked');
  try {
    const char = game.startNewGame();
    console.log('New game started, char:', char);
    showBirthScreen(char);
  } catch (e) {
    console.error(e);
    alert('启动游戏失败:\n' + e.message + '\n' + e.stack);
  }
});

// ---------- Load Game ----------
// ---------- Load/Save Game ----------
if (GameEngine.getExistingSaves().length > 0) {
  $('#btn-load').style.display = '';
}
$('#btn-load').addEventListener('click', () => {
  showSaveModal('load');
});

$('#btn-save').addEventListener('click', () => {
  if (game.state === 'living' && game.character) {
    showSaveModal('save');
  }
});

function showSaveModal(mode) {
  const modal = $('#save-modal');
  const container = $('#save-slots');
  const title = modal.querySelector('.modal-title');

  modal.classList.add('active');
  title.textContent = mode === 'save' ? '💾 选择存档位' : '📂 选择读取的存档';

  const saves = GameEngine.getExistingSaves();

  container.innerHTML = [1, 2].map(id => {
    const save = saves.find(s => s.id === id);
    if (!save) {
      return `
        <div class="save-slot empty">
          <div class="save-slot-id">存档 ${id}</div>
          <div class="save-slot-info">空槽位</div>
          ${mode === 'save' ? `<button class="btn btn-primary btn-sm btn-save-action" data-id="${id}">存档</button>` : ''}
        </div>
      `;
    }
    return `
      <div class="save-slot filled">
        <div class="save-slot-id">存档 ${id}</div>
        <div class="save-slot-info">
          <div class="save-name">${save.name}</div>
          <div class="save-detail">第${save.generation}代 · ${save.age}岁</div>
          <div class="save-date">${save.date}</div>
        </div>
        <button class="btn ${mode === 'save' ? 'btn-outline' : 'btn-primary'} btn-sm btn-save-action" data-id="${id}">
          ${mode === 'save' ? '覆盖' : '读取'}
        </button>
      </div>
    `;
  }).join('');

  container.onclick = (e) => {
    const btn = e.target.closest('.btn-save-action');
    if (btn) {
      const id = parseInt(btn.dataset.id);
      if (mode === 'save') {
        game.saveGame(id);
        showToast(`💾 存档 ${id} 保存成功！`);
        // Refresh modal to show updated info
        showSaveModal('save');
      } else {
        if (game.loadGame(id)) {
          showScreen('game');
          switchTab('events');
          updatePortrait();
          updateHeader();
          addEvent(`📂 存档 ${id} 已加载`, 'important');
          showToast(`✅ 读档成功！`);
          modal.classList.remove('active');
        } else {
          showToast('❌ 读档失败');
        }
      }
    }
  };
}

$('#btn-close-save').addEventListener('click', () => {
  $('#save-modal').classList.remove('active');
});

function showBirthScreen(char) {
  showScreen('birth');
  $('#birth-info').innerHTML = `
    <div class="birth-item"><span class="birth-item-label">朝代</span><span class="birth-item-value">${char.dynasty} · ${char.period}</span></div>
    <div class="birth-item"><span class="birth-item-label">姓名</span><span class="birth-item-value">${char.name}</span></div>
    <div class="birth-item"><span class="birth-item-label">性别</span><span class="birth-item-value">${char.gender === '男' ? '👦 男' : '👧 女'}</span></div>
    <div class="birth-item"><span class="birth-item-label">出身</span><span class="birth-item-value">${char.background.emoji} ${char.background.name}</span></div>
    <div class="birth-item"><span class="birth-item-label">家境</span><span class="birth-item-value">${char.background.desc}</span></div>
    <div class="birth-item"><span class="birth-item-label">父亲</span><span class="birth-item-value">${char.parents.father.name}</span></div>
    <div class="birth-item"><span class="birth-item-label">母亲</span><span class="birth-item-value">${char.parents.mother.name}</span></div>
    <div class="birth-item"><span class="birth-item-label">家产</span><span class="birth-item-value">${char.money} 两白银</span></div>
    ${char.generation > 1 ? `<div class="birth-item"><span class="birth-item-label">世代</span><span class="birth-item-value">第 ${char.generation} 代</span></div>` : ''}
  `;
}

$('#btn-start-life').addEventListener('click', () => {
  game.startLife();
  showScreen('game');
  switchTab('events');
  updatePortrait();
  addEvent(`🌅 ${game.character.dynasty}${game.character.period}，${game.character.background.name}的${game.character.gender === '男' ? '男' : '女'}婴${game.character.name}呱呱坠地。`, 'important');
});

// ---------- Next Year ----------
$('#btn-next-year').addEventListener('click', () => processNextYear());

function processNextYear() {
  try {
    $('#event-choices').innerHTML = '';
    const result = game.processYear();
    if (result === 'dead') { showDeathScreen(); return; }
    updatePortrait();
    updateHeader();
    if (activeTab !== 'events') renderTabContent(activeTab);
  } catch (e) {
    console.error(e);
    alert('游戏发生错误：' + e.message + '\n请按F12查看控制台详情，或尝试刷新页面。');
  }
}

// ---------- Game Callbacks ----------
game.onUpdate = (events, choices) => {
  addEvent(`—— ${game.character.age} 岁 ——`, 'age-header');
  events.forEach(e => {
    if (e.type === 'minigame') {
      // Trigger minigame (Exam)
      openMinigame(e.gameType, (won) => {
        if (e.gameType === 'exam') {
          const prevLen = game.yearEvents.length;
          game.handleExamResult(won);
          const newEvents = game.yearEvents.slice(prevLen);
          newEvents.forEach(ne => addEvent(ne.text, ne.type));

          updatePortrait();
          updateHeader();
          if (activeTab === 'career') renderCareerTab();
          $('#minigame-modal').classList.remove('active');
        }
      });
      // Also log the text
      addEvent(e.text, 'important');
    } else {
      addEvent(e.text, e.type);
    }
  });
  if (choices) showChoices(choices);
  updatePortrait();
  updateHeader();
};

game.onCareerChoice = careers => showCareerModal(careers);
game.onMarriage = (mode) => showMarriageModal(mode);
game.onDeath = (reason) => {
  showDeathScreen(reason);
};

// ---------- Event Log ----------
function addEvent(text, type = 'neutral') {
  const log = $('#event-log');
  const div = document.createElement('div');
  div.className = `event-item event-${type}`;
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function showChoices(choiceEvent) {
  $('#btn-next-year').disabled = true;
  addEvent(choiceEvent.text, 'important');
  const container = $('#event-choices');
  container.innerHTML = choiceEvent.choices.map((c, i) =>
    `<button class="choice-btn" data-i="${i}">${c.text}</button>`
  ).join('');
  container.querySelectorAll('.choice-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.i);
      game.makeChoice(i);
      container.innerHTML = '';
      $('#btn-next-year').disabled = false;
      addEvent(`➤ ${choiceEvent.choices[i].text}`, 'neutral');
      updatePortrait();
      updateHeader();
    });
  });
}

// ---------- Portrait & Header ----------
function updatePortrait() {
  const c = game.character;
  if (!c) return;

  const avatarEl = $('#portrait-avatar');
  // ★ PNG头像：所有年龄都使用PNG
  // ★ 贵族出身（皇亲国戚、官宦之家、书香门第）→ 始终使用 high 头像
  const gender = c.gender === '男' ? 'male' : 'female';
  const bgName = c.background?.name || '';
  const isNoble = ['皇亲国戚', '官宦之家', '书香门第'].includes(bgName);
  const beauty = (isNoble || c.charisma >= 80) ? 'high' : 'avg';
  const idx = c.avatarIndex ? c.avatarIndex[beauty] : 1;
  const imgName = `avatar_${gender}_${beauty}_${idx}.png`;
  const emoji = c.getAvatar();
  const basePath = import.meta.env.BASE_URL || '/';
  avatarEl.innerHTML = `<img src="${basePath}avatars/${imgName}" class="avatar-img" alt="${emoji}" onerror="this.style.display='none'; if(this.parentNode) this.parentNode.textContent='${emoji}'">`;

  // ★ 皇家背景头像框加金边
  const frameEl = $('#portrait-frame');
  if (frameEl) {
    frameEl.classList.remove('frame-royal', 'frame-noble', 'frame-scholar');
    if (bgName === '皇亲国戚') frameEl.classList.add('frame-royal');
    else if (bgName === '官宦之家') frameEl.classList.add('frame-noble');
    else if (bgName === '书香门第') frameEl.classList.add('frame-scholar');
  }

  $('#portrait-outfit').textContent = c.getCareerOutfit();
  $('#portrait-name').textContent = c.name;

  // ★ 显示出身背景和职业
  // ★ 显示出身背景和职业
  const bgEmoji = c.background?.emoji || '👤';
  const careerTitle = c.getCareerTitle();
  let careerInfo = '';

  if (c.career) {
    careerInfo = ` · 📋${careerTitle}`;
  } else if (c.age >= 16) {
    // Unemployed & Adult -> Show clickable "Select Career"
    careerInfo = ` · <span id="sidebar-career-link" style="cursor:pointer;color:#d35400;text-decoration:underline;">📋选择职业</span>`;
  } else {
    careerInfo = ` · 📋${careerTitle}`;
  }

  $('#portrait-info').innerHTML = `<span class="info-bg">${bgEmoji} ${bgName}</span>${careerInfo}`;

  // Add click listener for sidebar career link
  $('#portrait-info').querySelector('#sidebar-career-link')?.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent bubbling if needed
    showCareerModal(game.getAvailableCareers());
  });

  $('#portrait-title').textContent = careerTitle;
  $('#portrait-age').textContent = c.age;

  // ★ 美貌/聪明 标签显示
  const beautyLabel = c.charisma >= 90 ? '倾国倾城' : c.charisma >= 80 ? '容貌出众' : c.charisma >= 60 ? '清秀可人' : c.charisma >= 40 ? '相貌平平' : '其貌不扬';
  const intelLabel = c.intelligence >= 90 ? '天资聪颖' : c.intelligence >= 80 ? '才思敏捷' : c.intelligence >= 60 ? '聪明伶俐' : c.intelligence >= 40 ? '资质普通' : '愚钝木讷';

  // Render beauty/intel tags below portrait title
  let tagHTML = `<div class="portrait-tags">`;
  tagHTML += `<span class="portrait-tag tag-beauty" title="魅力 ${c.charisma}">✨${beautyLabel}</span>`;
  tagHTML += `<span class="portrait-tag tag-intel" title="才学 ${c.intelligence}">📚${intelLabel}</span>`;
  tagHTML += `</div>`;

  // Insert tags after portrait-title
  const titleEl = $('.portrait-title');
  if (titleEl) {
    let existingTags = titleEl.parentNode.querySelector('.portrait-tags');
    if (existingTags) existingTags.remove();
    titleEl.insertAdjacentHTML('afterend', tagHTML);
  }

  const stats = [
    { label: '❤️ 健康', key: 'health', cls: 'c-health' },
    { label: '😊 幸福', key: 'happiness', cls: 'c-happiness' },
    { label: '📚 才学', key: 'intelligence', cls: 'c-intelligence' },
    { label: '⚔️ 武力', key: 'martial', cls: 'c-martial' },
    { label: '✨ 魅力', key: 'charisma', cls: 'c-charisma' },
    { label: '🏅 声望', key: 'reputation', cls: 'c-reputation' },
  ];
  $('#quick-stats').innerHTML = stats.map(s => `
    <div class="stat-row">
      <div class="stat-header"><span>${s.label}</span><span>${c.getStat(s.key)}</span></div>
      <div class="stat-bar"><div class="stat-fill ${s.cls}" style="width:${c.getStat(s.key)}%"></div></div>
    </div>
  `).join('');
}

function updateHeader() {
  const c = game.character;
  if (!c) return;
  const dynastyText = c.dynasty || '未知朝代';
  const periodText = c.period || '未知时期';
  $('#header-dynasty').textContent = `${dynastyText} · ${periodText} · 第${c.generation}代`;
  $('#header-money').textContent = c.money;

  // Economy State Badge
  let ecoText = '';
  let ecoColor = '';
  if (game.economyState === 'boom') { ecoText = '📈 盛世'; ecoColor = '#4caf50'; }
  else if (game.economyState === 'bust') { ecoText = '📉 灾年'; ecoColor = '#f44336'; }
  else { ecoText = '⚖️ 平稳'; ecoColor = '#ff9800'; }

  // Check if element exists, if not create it
  let ecoBadge = document.getElementById('header-economy');
  if (!ecoBadge) {
    ecoBadge = document.createElement('div');
    ecoBadge.id = 'header-economy';
    ecoBadge.className = 'header-item';
    const moneyEl = document.getElementById('header-money');
    // Insert before the money display in header-right
    moneyEl.parentNode.parentNode.insertBefore(ecoBadge, moneyEl.parentNode);
  }
  ecoBadge.innerHTML = `<span style="color:${ecoColor};font-weight:bold;">${ecoText}</span>`;
}

// ---------- Career Tab ----------
function renderCareerTab() {
  const c = game.character;
  const panel = $('#tab-career');
  // Fix: Handle 'none' string or invalid career key to prevent crash
  if (!c.career || c.career === 'none' || !CAREER_PATHS[c.career]) {
    panel.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-emoji">💼</div>
        <p>${c.age < 16 ? '你还年幼，等到16岁再选择职业吧。' : '你还没有选择职业。'}</p>
        ${c.age >= 16 ? `<button class="btn btn-primary btn-sm" id="btn-choose-career-tab" style="margin-top:0.8rem;">选择职业</button>` : ''}
      </div>
    `;
    panel.querySelector('#btn-choose-career-tab')?.addEventListener('click', () => {
      showCareerModal(game.getAvailableCareers());
    });
    return;
  }

  const cd = CAREER_PATHS[c.career];
  const currentLevel = cd.levels[c.careerLevel];
  const nextLevel = cd.levels[c.careerLevel + 1];
  const xpPercent = nextLevel ? Math.min(100, (c.careerXP / (nextLevel.reqYears * 8 || 50)) * 100) : 100;

  panel.innerHTML = `
    <div class="career-header">
      <div class="career-current-emoji">${cd.emoji}</div>
      <div class="career-current-name">${cd.name}</div>
      <div class="career-current-title">${currentLevel.name}</div>
      <div class="career-current-desc">${currentLevel.desc}</div>
    </div>

    <div class="career-stats-row"><span>从业年数</span><span>${c.careerYears} 年</span></div>
    <div class="career-stats-row"><span>当前等级</span><span>${c.careerLevel + 1} / ${cd.levels.length}</span></div>
    <div class="career-stats-row"><span>年收入</span><span>${currentLevel.income[0]}-${currentLevel.income[1]} 两</span></div>

    ${nextLevel ? `
      <div class="section-title">晋升进度</div>
      <div class="career-xp-bar"><div class="career-xp-fill" style="width:${xpPercent}%"></div></div>
      <div style="font-size:0.78rem;color:var(--ink-light);">下一级：${nextLevel.name}
        ${nextLevel.reqYears ? ` · 需${nextLevel.reqYears}年` : ''}
        ${nextLevel.reqWealth ? ` · 需财${nextLevel.reqWealth}两` : ''}
        ${nextLevel.reqReputation ? ` · 需声望${nextLevel.reqReputation}` : ''}
        ${nextLevel.reqIntelligence ? ` · 需才学${nextLevel.reqIntelligence}` : ''}
        ${nextLevel.reqMartial ? ` · 需武力${nextLevel.reqMartial}` : ''}
      </div>
    ` : '<p style="text-align:center;margin-top:0.5rem;color:var(--gold-accent);font-weight:600;">🎉 已达最高等级！</p>'}

    <div class="section-title">发展路径</div>
    <div class="career-path">
      ${cd.levels.map((lvl, i) => {
    const status = i < c.careerLevel ? 'done' : i === c.careerLevel ? 'current' : 'locked';
    return `
          <div class="career-level-item ${status}">
            <div class="level-badge ${status}">${i + 1}</div>
            <div>
              <div class="level-name">${lvl.name}</div>
              <div class="level-desc">${lvl.desc}</div>
              <div class="level-req">收入 ${lvl.income[0]}-${lvl.income[1]} 两/年</div>
            </div>
          </div>
        `;
  }).join('')}
    </div>

    <button class="btn btn-outline btn-sm change-career-btn" id="btn-change-career">转行</button>
    <button class="btn btn-outline btn-sm" id="btn-resign" style="margin-left:0.5rem;color:var(--red-accent);border-color:var(--red-accent);">辞职</button>
  `;

  panel.querySelector('#btn-change-career')?.addEventListener('click', () => {
    showCareerModal(game.getAvailableCareers());
  });

  panel.querySelector('#btn-resign')?.addEventListener('click', () => {
    if (confirm('确定要辞去官职告老还乡吗？（积累的经验和职级将清零）')) {
      const res = game.resignCareer();
      showToast(res.msg);
      activeTab = 'events'; // Switch to events to show msg
      renderTabContent('career'); // Re-render logic will show empty state
      switchTab('career'); // Refresh
      updateHeader();
    }
  });
}

// ---------- Property Tab ----------
function renderPropertyTab() {
  const c = game.character;
  const panel = $('#tab-property');
  const totalAsset = c.getTotalAssetValue();
  const propIncome = c.getPropertyIncome();

  panel.innerHTML = `
    <div class="prop-summary">
      <div class="prop-card"><div class="prop-card-value">${c.money}</div><div class="prop-card-label">白银（两）</div></div>
      <div class="prop-card"><div class="prop-card-value">${totalAsset}</div><div class="prop-card-label">总资产</div></div>
      <div class="prop-card"><div class="prop-card-value">${propIncome}</div><div class="prop-card-label">资产年收入</div></div>
      <div class="prop-card"><div class="prop-card-value" style="color:var(--red-accent);">-${game.lastFamilyExpense || 0}</div><div class="prop-card-label">家族年消耗</div></div>
      <div class="prop-card"><div class="prop-card-value">${c.totalWealth}</div><div class="prop-card-label">累计财富</div></div>
    </div>

    <!-- Phase 4: Money Shop -->
    <div class="section-title">💸 钱庄</div>
    <div class="money-shop-panel" style="background:#fff8e1;padding:0.8rem;border-radius:8px;margin-bottom:1rem;border:1px solid #ffe0b2;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
                <div style="font-weight:bold;color:#bf360c;">当前债务：${c.loans ? c.loans.reduce((s, l) => s + l.amount, 0) : 0} 两</div>
                <div style="font-size:0.8rem;color:#e65100;">年利率：${game.economyState === 'boom' ? '8% (盛世优惠)' : (game.economyState === 'bust' ? '15% (灾年高利)' : '10%')}</div>
            </div>
            <div>
                <button class="btn btn-outline btn-sm" id="btn-borrow">借贷</button>
                <button class="btn btn-outline btn-sm" id="btn-repay">还款</button>
            </div>
        </div>
    </div>

    <div class="section-title">🏠 我的产业 (${c.properties.length})</div>
    ${c.properties.length === 0 ? '<div class="empty-state"><p>暂无产业</p></div>' : ''}
    
    ${c.properties.length > 0 ? (() => {
      // Group properties
      const groups = {};
      c.properties.forEach((p, index) => {
        if (!groups[p.name]) {
          groups[p.name] = { name: p.name, emoji: p.emoji, count: 0, totalValue: 0, totalIncome: 0, lastIndex: -1 };
        }
        groups[p.name].count++;
        groups[p.name].totalValue += p.value;
        groups[p.name].totalIncome += p.income;
        groups[p.name].lastIndex = index; // Keep track of last index
        groups[p.name].totalLevel = (groups[p.name].totalLevel || 0) + (p.level || 1);
      });
      // Calculate avg level
      Object.values(groups).forEach(g => g.avgLevel = Math.floor(g.totalLevel / g.count));

      return `
      <table class="property-table">
        <thead>
          <tr>
            <th>名称</th>
            <th>数量</th>
            <th>总价值</th>
            <th>总年收</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          ${Object.values(groups).map(g => `
            <tr>
              <td>
                <span class="prop-emoji">${g.emoji}</span> ${g.name} 
                <span class="badge" style="font-size:0.7em;background:#eee;">Lv.${g.avgLevel}</span>
              </td>
              <td>x${g.count}</td>
              <td>${g.totalValue}两</td>
              <td>+${g.totalIncome}</td>
              <td>
                <button class="btn btn-outline btn-xs" data-upgrade="${g.lastIndex}">升级</button>
                <button class="btn btn-outline btn-xs" data-sell="${g.lastIndex}">卖出</button>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>`;
    })() : ''}

    <div class="section-title">🛒 购置产业</div>
    <div class="buy-grid">
      ${PROPERTY_TYPES.map((p, i) => {
      const maxAfford = Math.floor(c.money / p.value);
      return `
        <div class="buy-card ${maxAfford <= 0 ? 'disabled' : ''}" data-type="${i}">
          <div class="buy-emoji">${p.emoji}</div>
          <div class="buy-name">${p.name}</div>
          <div class="buy-price">${p.value} 两</div>
          ${p.income > 0 ? `<div class="buy-income">年入 +${p.income}</div>` : ''}
          ${maxAfford > 0 ? `
          <div class="buy-qty-row">
            <button class="qty-btn qty-minus" data-type="${i}">−</button>
            <input type="number" class="qty-input" data-type="${i}" value="1" min="1" max="${maxAfford}">
            <button class="qty-btn qty-plus" data-type="${i}">+</button>
          </div>
          <div class="buy-actions">
            <button class="btn btn-primary btn-xs btn-buy-qty" data-type="${i}">购买</button>
            <button class="btn btn-secondary btn-xs btn-buy-max" data-type="${i}" title="买到买不起为止">全买(${maxAfford})</button>
          </div>` : ''}
        </div>`;
    }).join('')}
    </div>
  `;

  // Sell handlers
  panel.querySelectorAll('[data-sell]').forEach(btn => {
    btn.addEventListener('click', () => {
      const result = game.sellProperty(parseInt(btn.dataset.sell));
      showToast(result.msg);
      renderPropertyTab();
      updateHeader();
    });
  });

  // Qty +/- handlers
  panel.querySelectorAll('.qty-minus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const input = panel.querySelector(`.qty-input[data-type="${btn.dataset.type}"]`);
      if (input) input.value = Math.max(1, parseInt(input.value || 1) - 1);
    });
  });
  panel.querySelectorAll('.qty-plus').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const input = panel.querySelector(`.qty-input[data-type="${btn.dataset.type}"]`);
      if (input) input.value = Math.min(parseInt(input.max), parseInt(input.value || 1) + 1);
    });
  });

  // Buy qty handler
  panel.querySelectorAll('.btn-buy-qty').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const typeIdx = parseInt(btn.dataset.type);
      const input = panel.querySelector(`.qty-input[data-type="${typeIdx}"]`);
      const qty = parseInt(input?.value || 1);
      let bought = 0;
      for (let i = 0; i < qty; i++) {
        const result = game.buyProperty(typeIdx);
        if (result.success) bought++;
        else break;
      }
      showToast(bought > 0 ? `✅ 购入${PROPERTY_TYPES[typeIdx].name} x${bought}！` : '❌ 银两不足');
      renderPropertyTab();
      updateHeader();
    });
  });

  // Buy max handler
  panel.querySelectorAll('.btn-buy-max').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const typeIdx = parseInt(btn.dataset.type);
      let bought = 0;
      while (true) {
        const result = game.buyProperty(typeIdx);
        if (result.success) bought++;
        else break;
      }
      showToast(bought > 0 ? `✅ 一口气购入${PROPERTY_TYPES[typeIdx].name} x${bought}！` : '❌ 银两不足');
      renderPropertyTab();
      updateHeader();
    });
  });

  // Upgrade handler (Phase 4)
  panel.querySelectorAll('[data-upgrade]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.upgrade);
      const result = game.upgradeProperty(idx);
      showToast(result.msg);
      renderPropertyTab();
      updateHeader();
    });
  });

  // Money Shop Handlers (Phase 4)
  panel.querySelector('#btn-borrow')?.addEventListener('click', () => {
    showInputModal('借贷', '请输入借款金额（需偿还利息）：', '100', (val) => {
      const amount = parseInt(val);
      if (isNaN(amount) || amount <= 0) return showToast('金额无效');
      const res = game.borrowMoney(amount);
      showToast(res.msg);
      renderPropertyTab();
      updateHeader();
    });
  });

  panel.querySelector('#btn-repay')?.addEventListener('click', () => {
    const c = game.character;
    if (!c.loans || c.loans.length === 0) return showToast('当前无债务。');
    // Simple repay first loan
    const res = game.repayLoan(0);
    showToast(res.msg);
    renderPropertyTab();
    updateHeader();
  });

  // Business Empire Section (Phase 11)
  const businesses = game.character.businesses || [];

  let bizHtml = `<div class="section-title" style="margin-top:2rem;">🏭 商业帝国 <span style="font-size:0.8rem;font-weight:normal;color:#666;">(高风险高回报)</span></div>`;

  // Owned
  if (businesses.length > 0) {
    bizHtml += `<div class="game-card-grid">`;
    businesses.forEach(b => {
      const type = BUSINESS_TYPES.find(t => t.id === b.id);
      bizHtml += `
            <div class="business-card" style="border:1px solid #ddd;padding:0.8rem;border-radius:8px;background:#f9f9f9;">
              <div style="font-size:1.5rem;">${type.emoji}</div>
              <div style="font-weight:bold;">${b.name}</div>
              <div style="font-size:0.8rem;color:#666;">经营: ${game.character.age - b.yearAcquired}年</div>
              <div style="font-size:0.8rem;">基准年收: ${type.baseIncome}两</div>
            </div>`;
    });
    bizHtml += `</div>`;
  } else {
    bizHtml += `<div class="empty-state" style="margin-bottom:1rem;">暂无产业，请投资</div>`;
  }

  // Shop
  bizHtml += `<div class="section-title" style="font-size:0.9rem;border:none;">投资新产业</div>`;
  bizHtml += `<div class="game-card-grid" style="grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));">`;
  BUSINESS_TYPES.forEach(type => {
    const canAfford = game.character.money >= type.cost;

    bizHtml += `
        <div class="business-card" style="border:1px solid #eee;padding:0.8rem;border-radius:8px;">
          <div style="font-size:1.5rem;">${type.emoji}</div>
          <div style="font-weight:bold;">${type.name}</div>
          <div style="font-size:0.75rem;color:#666;height:3em;overflow:hidden;margin:0.2rem 0;">${type.desc}</div>
          <div style="margin:0.5rem 0;font-size:0.85rem;font-weight:bold;color:#d35400;">💰 ${type.cost}两</div>
          <button class="btn btn-sm ${canAfford ? 'btn-primary' : 'btn-outline'}" data-biz="${type.id}" ${canAfford ? '' : 'disabled'} style="width:100%;">投资</button>
        </div>
      `;
  });
  bizHtml += `</div>`;

  // Append
  const bizDiv = document.createElement('div');
  bizDiv.innerHTML = bizHtml;
  panel.appendChild(bizDiv);

  // Handlers
  panel.querySelectorAll('[data-biz]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopImmediatePropagation(); // Prevent multiple triggers if any
      const res = game.buyBusiness(btn.dataset.biz);
      showToast(res.msg);
      if (res.success) {
        renderPropertyTab();
        updateHeader();
      }
    });
  });

  // Family Legacy Section (Phase 11)
  const legacies = game.familyLegacies || []; // unlocked legacies
  const availableLegacies = FAMILY_LEGACIES;

  let legacyHtml = `<div class="section-title" style="margin-top:2rem;">📜 传世家训 <span style="font-size:0.8rem;font-weight:normal;color:#666;">(跨周目永久生效)</span></div>`;
  legacyHtml += `<div class="game-card-grid" style="grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));">`;

  availableLegacies.forEach(leg => {
    const isUnlocked = legacies.includes(leg.id);
    const c = game.character;
    const canAfford = c.money >= leg.cost && c.reputation >= leg.reputationCost;

    legacyHtml += `
      <div class="legacy-card ${isUnlocked ? 'unlocked' : ''} style="border:1px solid #ddd;padding:1rem;border-radius:8px;background:${isUnlocked ? '#fff8e1' : '#fff'};">
        <div style="font-size:2rem;margin-bottom:0.5rem;">${leg.emoji}</div>
        <div class="legacy-info">
          <div style="font-weight:bold;margin-bottom:0.3rem;">${leg.name}</div>
          <div style="font-size:0.85rem;color:#555;margin-bottom:0.5rem;">${leg.desc}</div>
          <div style="font-size:0.8rem;color:${isUnlocked ? 'green' : (canAfford ? '#d35400' : '#999')};">
            ${isUnlocked ? '✅ 已设立' : `💰 ${leg.cost} 两 + 声望 ${leg.reputationCost}`}
          </div>
        </div>
        ${!isUnlocked ? `<button class="btn btn-sm ${canAfford ? 'btn-primary' : 'btn-outline'}" data-legacy="${leg.id}" ${canAfford ? '' : 'disabled'} style="width:100%;margin-top:0.5rem;">设立家训</button>` : ''}
      </div>
      `;
  });
  legacyHtml += `</div>`;

  // Append to panel
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = legacyHtml;
  panel.appendChild(tempDiv);

  // Legacy handlers
  panel.querySelectorAll('[data-legacy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const legId = btn.dataset.legacy;
      const res = game.establishLegacy(legId);
      if (res.success) {
        showToast(res.msg);
        renderPropertyTab();
        updateHeader();
      } else {
        showToast(res.msg);
      }
    });
  });
}

// ---------- Input Modal ----------
function showInputModal(title, label, defaultValue, onConfirm) {
  const modal = $('#input-modal');
  const titleEl = modal.querySelector('.modal-title');
  const labelEl = modal.querySelector('#input-label');
  const inputEl = modal.querySelector('#input-value');
  const confirmBtn = modal.querySelector('#btn-confirm-input');
  const cancelBtn = modal.querySelector('#btn-cancel-input');
  const closeBtn = modal.querySelector('#btn-close-input');

  titleEl.textContent = title;
  labelEl.textContent = label;
  inputEl.value = defaultValue || '';

  modal.classList.add('active');
  inputEl.focus();

  const close = () => {
    modal.classList.remove('active');
    confirmBtn.replaceWith(confirmBtn.cloneNode(true)); // remove listeners
    cancelBtn.replaceWith(cancelBtn.cloneNode(true));
    closeBtn.replaceWith(closeBtn.cloneNode(true));
  };

  // Re-query buttons after cloning
  const newConfirm = modal.querySelector('#btn-confirm-input');
  const newCancel = modal.querySelector('#btn-cancel-input');
  const newClose = modal.querySelector('#btn-close-input');

  newConfirm.addEventListener('click', () => {
    const val = inputEl.value;
    if (val) onConfirm(val);
    close();
  });

  newCancel.addEventListener('click', close);
  newClose.addEventListener('click', close);

  // Enter key to confirm
  inputEl.onkeydown = (e) => {
    if (e.key === 'Enter') {
      newConfirm.click();
    }
  };
}

// ---------- Family Tab ----------
function renderFamilyTab() {
  const c = game.character;
  const panel = $('#tab-family');
  let html = '<div class="section-title">👨‍👩 父母</div>';

  html += familyMemberHTML('👨', c.parents.father.name, '父亲' + (c.parents.father.alive ? '' : '（已故）'), !c.parents.father.alive);
  html += familyMemberHTML('👩', c.parents.mother.name, '母亲' + (c.parents.mother.alive ? '' : '（已故）'), !c.parents.mother.alive);

  // ★ 配偶显示 (支持多妻/多夫逻辑其实是一样的，只是称呼不同)
  const spouseLabel = c.gender === '男' ? `妻妾 (${c.spouses.length})` : `夫君 (${c.spouses.length})`;
  html += `<div class="section-title">💕 ${spouseLabel}</div>`;

  if (c.spouses.length > 0) {
    c.spouses.forEach((sp, i) => {
      const se = sp.gender === '女' ? '👩' : '👨';
      let title = '';
      if (c.gender === '男') {
        title = i === 0 ? '正妻' : `第${i}妾`;
      } else {
        title = i === 0 ? '夫君' : `面首${i}`; // 对应女性角色的多伴侣称呼
      }

      // 生育限制：女性角色自己生，男性角色靠妻妾生
      // Male char: depends on spouse age. Female char: depends on self age.
      let canBirth = false;
      if (c.gender === '男') {
        canBirth = sp.alive && sp.age >= 16 && sp.age <= 50 && !sp._birthTriedThisYear;
      } else {
        // Female char can only have child with ONE husband/partner per year? 
        // Or just check self age. Let's stick to valid marriage partner logic.
        canBirth = sp.alive && c.age >= 16 && c.age <= 50 && !sp._birthTriedThisYear;
      }

      const birthBtn = canBirth ? `<button class="btn btn-outline btn-xs btn-birth" data-spouse="${i}" title="尝试生娃（有概率）">🍼生娃</button>` :
        (sp.alive && sp._birthTriedThisYear ? `<span class="birth-tried">今年已试</span>` : '');

      html += `<div class="family-member ${!sp.alive ? 'deceased' : ''}">
        <span class="family-emoji">${se}</span>
        <div style="flex:1;">
          <div class="family-name">${sp.name}</div>
          <div class="family-detail">${title} · ${sp.trait || '普通'} · ${sp.age}岁${sp.alive ? '' : '（已故）'}</div>
        </div>
        <div class="family-action">${birthBtn}</div>
      </div>`;
    });
  } else {
    html += '<div class="empty-state"><p>尚未婚配</p></div>';
  }

  html += `<div class="section-title">👶 子孙 (${c.children.length})</div>`;
  if (c.children.length === 0) {
    html += '<div class="empty-state"><p>暂无子女</p></div>';
  } else {
    c.children.forEach((child, i) => {
      // Training button for children 3-15
      const canTrain = child.alive && child.age >= 3 && child.age < 16;
      const trainBtn = canTrain ? `<button class="btn btn-outline btn-xs btn-train" data-child="${i}">📖 培养</button>` : '';

      // Matchmake button for children >= 16 and not married
      // Fix: check for valid spouse object (has name)
      // Fix: handle legacy save where alive might be undefined (default to true)
      const isAlive = child.alive !== false;
      const isMarried = child.spouse && child.spouse.name;
      const canMatch = isAlive && child.age >= 16 && !isMarried;
      const matchBtn = canMatch ? `<button class="btn btn-outline btn-xs btn-matchmake" data-child="${i}">💞 说媒</button>` : '';

      const genderEmoji = child.gender === '男' ? '👦' : '👧';
      const status = isMarried ? `已婚${child.children ? ' · 子女' + child.children.length : ''}` : '未婚';

      let careerInfo = '';
      if (child.age >= 16) {
        if (child.career && CAREER_PATHS[child.career]) {
          const cData = CAREER_PATHS[child.career];
          const lvl = child.careerLevel || 0;
          const lvlName = (cData.levels[lvl]) ? cData.levels[lvl].name : '';
          careerInfo = ` · ${cData.emoji}${lvlName}`;
        } else {
          careerInfo = ' · 无业';
        }
      }

      html += `<div class="family-member ${!isAlive ? 'deceased' : ''}">
         <span class="family-emoji">${genderEmoji}</span>
         <div style="flex:1;">
           <div class="family-name">${child.name}</div>
           <div class="family-sub-detail">
             ${child.age}岁 · ${status}${careerInfo}<br>
             才${child.intelligence || 50} 武${child.martial || 50} 魅${child.charisma || 50}
           </div>
         </div>
         <div class="family-action" style="display:flex;gap:0.3rem;">
           ${trainBtn}
           ${matchBtn}
         </div>
      </div>`;
    });
  }

  // Family stats
  const familySize = c.getFamilySize();
  const lastExpense = game.lastFamilyExpense || 0;
  if (familySize > 1) {
    html += `<div class="section-title">📊 家族概况</div>`;
    html += `<div class="family-stats">
      <div class="stat-item">👥 家族人口：${familySize}人</div>
      <div class="stat-item">💕 妻妾：${c.spouses.filter(s => s.alive).length}人</div>
      <div class="stat-item">👶 子女：${c.children.filter(ch => ch.alive).length}人</div>
      <div class="stat-item">💰 年家族开销：${lastExpense}两</div>
    </div>`;
  }

  // Ancestors
  if (c.ancestors && c.ancestors.length > 0) {
    html += `<div class="section-title">🏮 祖宗牌位 (${c.ancestors.length})</div>`;
    html += `<div class="ancestor-list">
      ${c.ancestors.map(a => `
        <div class="ancestor-card">
          <div class="ancestor-gen">第${a.generation}代</div>
          <div class="ancestor-name">${a.name}</div>
          <div class="ancestor-info">${a.dynasty} · 享年${a.age}岁</div>
          <div class="ancestor-career">${a.career || '平民'}</div>
          <div class="ancestor-score">评分:${a.score}</div>
        </div>
      `).join('')}
    </div>`;
  }

  panel.innerHTML = html;

  // ★ 生娃按钮事件
  panel.querySelectorAll('.btn-birth').forEach(btn => {
    btn.addEventListener('click', () => {
      const spIdx = parseInt(btn.dataset.spouse);
      const result = game.tryHaveChild(spIdx);
      if (result) {
        showToast(result.msg);
        renderFamilyTab(); // refresh
        updatePortrait();
        updateHeader();
      }
    });
  });

  // ★ 培养按钮事件
  panel.querySelectorAll('.btn-train').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.child);
      const child = game.character.children[idx];
      $('#training-modal').classList.add('active');
      renderTrainingOptions(idx);
    });
  });

  // ★ 说媒按钮事件
  panel.querySelectorAll('.btn-matchmake').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.child);
      showMatchmakingModal(index);
    });
  });
}

function showMatchmakingModal(childIndex) {
  const modal = $('#matchmaking-modal');
  const container = $('#matchmaking-candidates');
  const child = game.character.children[childIndex];
  if (!child) return;

  const candidates = game.generateSpouseCandidates(childIndex);

  container.innerHTML = candidates.map((c, i) => `
    <div class="candidate-card" data-index="${i}">
       <div style="font-size:2rem;margin-right:1rem;">${c.gender === '男' ? '👨' : '👩'}</div>
       <div class="candidate-info">
         <div class="candidate-name">${c.name}</div>
         <div class="candidate-detail">
           ${c.age}岁 · ${c.bg}<br>
           ${c.trait.trait} · 嫁妆${c.dowry}两
         </div>
       </div>
       <button class="btn btn-primary btn-sm btn-select-spouse" data-idx="${i}">选择</button>
    </div>
  `).join('');

  // Select spouse handler
  // Not implemented completely in original code, fixing here:
  // Need a game method for matching child... assume game.matchChild(childIndex, candidate)
  // But standard engine doesn't have it exposed simply. 
  // For now, simple mock implementation:
  container.querySelectorAll('.btn-select-spouse').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx);
      const spouse = candidates[idx];

      // Fix: Use game engine method to deduct cost and handle logic
      const result = game.matchmake(childIndex, spouse);

      if (result.success) {
        showToast(result.msg);
        modal.classList.remove('active');
        renderFamilyTab();
        updateHeader(); // Update money
      } else {
        showToast(result.msg);
      }
    });
  });

  modal.classList.add('active');
}

// ---------------- UI: Achievements ----------------
$('#btn-achievement').addEventListener('click', () => {
  $('#achievement-modal').classList.add('active');
  renderAchievements();
});

$('#btn-close-achievement').addEventListener('click', () => {
  $('#achievement-modal').classList.remove('active');
});

function renderAchievements() {
  const container = $('#achievement-list');
  const unlocked = game.achievements || [];

  container.innerHTML = ACHIEVEMENTS.map(ach => {
    const isUnlocked = unlocked.includes(ach.id);
    return `
      <div class="achievement-card ${isUnlocked ? 'unlocked' : 'locked'}">
        <div class="achievement-icon">${isUnlocked ? '🏆' : '🔒'}</div>
        <div class="achievement-info">
          <div class="achievement-name">${ach.name}</div>
          <div class="achievement-desc">${isUnlocked ? ach.desc : (ach.secret ? '???' : ach.desc)}</div>
        </div>
        <div class="achievement-rarity rarity-${ach.rarity}">${ach.rarity.toUpperCase()}</div>
      </div>
    `;
  }).join('');
}

// ---------------- UI: Child Training ----------------
$('#btn-close-training').addEventListener('click', () => {
  $('#training-modal').classList.remove('active');
});

function renderTrainingOptions(childIdx) {
  const container = $('#training-options');
  const child = game.character.children[childIdx];
  $('#training-modal .modal-title').textContent = `📖 培养 ${child.name}`;

  container.innerHTML = CHILD_TRAINING_METHODS.map(method => {
    const cost = method.cost;
    const canAfford = game.character.money >= cost;
    return `
      <div class="training-card" data-id="${method.id}">
        <div class="training-name">${method.name}</div>
        <div class="training-cost">💰 ${cost}两</div>
        <div class="training-desc">${method.desc}</div>
        <button class="btn btn-primary btn-sm btn-do-train" data-id="${method.id}" ${!canAfford ? 'disabled' : ''}>选择</button>
      </div>
    `;
  }).join('');

  container.querySelectorAll('.btn-do-train').forEach(btn => {
    btn.addEventListener('click', () => {
      const methodId = btn.dataset.id;
      const result = game.trainChild(childIdx, methodId);
      if (result.success) {
        showToast(result.msg);
        $('#training-modal').classList.remove('active');
        renderFamilyTab();
        updateHeader();
      } else {
        showToast(result.msg);
      }
    });
  });
}

$('#btn-close-matchmaking').addEventListener('click', () => {
  $('#matchmaking-modal').classList.remove('active');
});

function familyMemberHTML(emoji, name, detail, deceased) {
  return `<div class="family-member ${deceased ? 'deceased' : ''}">
    <span class="family-emoji">${emoji}</span>
    <div style="flex:1;">
      <div class="family-name">${name}</div>
      <div class="family-detail">${detail}</div>
    </div>
    ${deceased ? '' : '<div class="family-action"></div>'}
  </div>`;
}

function familyMemberActionHTML(child, index) {
  const isAdult = child.age >= 16;
  const isMarried = !!child.spouse;
  const canMatchmake = isAdult && !isMarried && child.alive;

  let html = `<div class="family-member ${child.alive ? '' : 'deceased'}">
    <span class="family-emoji">${child.gender === '男' ? '👦' : '👧'}</span>
    <div style="flex:1;">
      <div class="family-name">
        ${child.name} 
        ${child.trait ? `<span class="badge ${child.trait === 'spendthrift' ? 'badge-red' : 'badge-green'}">${CHILD_TRAITS[child.trait].emoji}${CHILD_TRAITS[child.trait].name}</span>` : ''}
      </div>
      <div class="family-detail">${child.gender === '男' ? '子' : '女'} · ${child.age}岁${child.alive ? '' : '（已故）'}</div>
      <div class="family-detail">${child.career ? CAREER_PATHS[child.career].name + 'Lv.' + (child.careerLevel || 0) : '无业'}</div>
      ${isMarried ? `<div class="family-sub-detail">配偶：${child.spouse.name} (${child.spouse.age}岁)</div>` : ''}
    </div>
    <div class="family-action">
      ${canMatchmake ? `<button class="btn btn-outline btn-xs btn-matchmake" data-child="${index}">说媒(50两)</button>` : ''}
      ${!isAdult && child.alive ? `<button class="btn btn-outline btn-xs btn-train" data-child="${index}">培养</button>` : ''}
    </div>
  </div>`;
  return html;
}

// ---------- Health Tab ----------
function renderHealthTab() {
  const c = game.character;
  const panel = $('#tab-health');
  const h = c.getStat('health');
  const statusText = h >= 80 ? '身体强健' : h >= 60 ? '身体健康' : h >= 40 ? '略感不适' : h >= 20 ? '体弱多病' : '命悬一线';
  const statusColor = h >= 60 ? 'var(--green-muted)' : h >= 40 ? 'var(--gold-accent)' : 'var(--red-accent)';

  panel.innerHTML = `
    <div class="health-overview">
      <div class="health-big" style="color:${statusColor}">❤️ ${h}</div>
      <div class="health-status" style="color:${statusColor}">${statusText}</div>
      <div class="health-label">年龄 ${c.age} 岁</div>
    </div>

    <div class="section-title">🤒 当前病症 (${c.conditions.length})</div>
    ${c.conditions.length === 0 ? '<div class="empty-state"><p>无病无灾，身体康健 🎉</p></div>' : ''}
    ${c.conditions.map((cond, i) => `
      <div class="condition-item">
        <div>
          <div class="condition-name">${cond.name}</div>
          <div class="condition-desc">${cond.desc}</div>
          <div class="condition-drain">每年健康 -${cond.healthDrain}</div>
        </div>
        <button class="btn btn-sm btn-outline" data-treat="${i}">求医 (${cond.treatCost}两)</button>
      </div>
    `).join('')}

    <div class="section-title">🧘 养生之法</div>
    <div class="remedy-grid">
      ${HEALTH_REMEDIES.map((r, i) => {
    const isTaichi = r.freePerYear;
    const taichiUsed = isTaichi && game.taichiUsedThisYear;
    const cantAfford = c.money < r.cost;
    const disabled = taichiUsed || cantAfford;
    return `
        <div class="remedy-card ${disabled ? 'disabled' : ''}" data-remedy="${i}">
          <div class="remedy-emoji">${r.emoji}</div>
          <div class="remedy-name">${r.name}</div>
          <div class="remedy-effect">健康 +${r.healthGain}</div>
          <div class="remedy-cost">${taichiUsed ? '今年已用' : (r.cost > 0 ? r.cost + ' 两' : '免费')}</div>
        </div>`;
  }).join('')}
    </div>
  `;

  panel.querySelectorAll('[data-treat]').forEach(btn => {
    btn.addEventListener('click', () => {
      const result = game.treatCondition(parseInt(btn.dataset.treat));
      showToast(result.msg);
      renderHealthTab();
      updatePortrait();
      updateHeader();
    });
  });

  panel.querySelectorAll('.remedy-card:not(.disabled)').forEach(card => {
    card.addEventListener('click', () => {
      const result = game.useRemedy(parseInt(card.dataset.remedy));
      if (result) {
        showToast(result.msg);
        renderHealthTab();
        updatePortrait();
        updateHeader();
      }
    });
  });
}

// ---------- Social Tab ----------
function renderSocialTab() {
  const c = game.character;
  const panel = $('#tab-social');
  const alive = c.relationships.filter(r => r.alive);
  const dead = c.relationships.filter(r => !r.alive);

  let html = '';

  // ★ 婚配中心 — 始终显示候选人
  if (c.age >= 16) {
    html += `<div class="section-title">💒 婚配中心</div>`;
    const canMarry = c.spouses.length === 0;
    const canConcubine = c.gender === '男' && c.spouses.length > 0 && c.spouses.length < 7;
    const atMax = c.gender === '男' && c.spouses.length >= 7;
    const isFemaleMarried = c.gender === '女' && c.spouses.length > 0;

    if (atMax) {
      html += `<div class="marriage-center-note">妻妾已满（${c.spouses.length}/7），不可再娶。</div>`;
    } else if (isFemaleMarried) {
      html += `<div class="marriage-center-note">你已嫁为人妇。</div>`;
    } else {
      // Generate candidates
      const candidates = game.generateMarriageCandidates();
      panel._marriageCandidates = candidates;
      const modeLabel = canMarry ? '求亲' : '纳妾';
      html += `<div class="marriage-center-desc">${canMarry ? '媒人推荐了几位佳人，择一求亲吧：' : `已有${c.spouses.length}位妻妾，可再纳妾：`}</div>`;
      html += `<div class="marriage-candidates">`;
      candidates.forEach((cand, i) => {
        const pct = Math.round(cand.successRate * 100);
        const pctColor = pct >= 70 ? 'var(--green-muted)' : pct >= 50 ? 'var(--gold-accent)' : 'var(--red-accent)';
        html += `<div class="marriage-candidate-card">
          <div class="cand-header">
            <span class="family-emoji">${cand.gender === '女' ? '👩' : '👨'}</span>
            <div style="flex:1;">
              <div class="family-name">${cand.name}</div>
              <div class="family-detail">${cand.bg} · ${cand.trait} · ${cand.age}岁</div>
            </div>
            <span class="cand-rate" style="color:${pctColor};">${pct}%</span>
          </div>
          <div class="cand-actions">
            <button class="btn btn-primary btn-xs btn-social-marry" data-cand="${i}">💌 ${modeLabel}</button>
          </div>
        </div>`;
      });
      html += `</div>`;
      html += `<button class="btn btn-outline btn-sm btn-refresh-cand" style="margin-top:0.5rem;width:100%;">🔄 换一批人选</button>`;
    }
  }

  html += `<div class="section-title">🤝 人际关系(${alive.length})</div>`;
  if (alive.length === 0) {
    html += '<div class="empty-state"><div class="empty-state-emoji">🤝</div><p>还没有结交任何朋友。<br>随着年龄增长，你会结识更多人。</p></div>';
  } else {
    alive.forEach(r => {
      html += `<div class="social-member">
        <span class="family-emoji">${r.emoji}</span>
        <div><div class="family-name">${r.name}</div><div class="family-detail">${r.type} · ${r.desc}</div></div>
      </div>`;
    });
  }

  if (dead.length > 0) {
    html += `<div class="section-title" style="opacity:0.5">已故(${dead.length})</div>`;
    dead.forEach(r => {
      html += `<div class="social-member deceased">
        <span class="family-emoji">${r.emoji}</span>
        <div><div class="family-name">${r.name}</div><div class="family-detail">${r.type}（已故）</div></div>
      </div>`;
    });
  }

  panel.innerHTML = html;

  // ★ Marriage center handlers — store candidates on panel for access
  if (panel._marriageCandidates) {
    panel.querySelectorAll('.btn-social-marry').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.cand);
        const cand = panel._marriageCandidates[idx];
        if (cand) {
          const result = game.courtMarriage(cand);
          showToast(result.msg);
          renderSocialTab();
          if (activeTab === 'family') renderFamilyTab();
          updatePortrait();
        }
      });
    });
  }

  panel.querySelector('.btn-refresh-cand')?.addEventListener('click', () => {
    renderSocialTab();
  });
}

// ---------- Games Tab ----------
function renderGamesTab() {
  const panel = $('#tab-games');
  const used = game.minigameUsedThisYear;
  panel.innerHTML = `
    <div class="section-title">🎮 古代游艺 <span style="font-size:0.8rem;color:${used ? 'var(--red-accent)' : 'var(--green-muted)'};">${used ? '（今年已玩）' : '（每年一次）'}</span></div>
    <div class="game-card-grid">
      <div class="game-card ${used ? 'disabled' : ''}" data-game="archery">
        <div class="game-card-emoji">🏹</div>
        <div class="game-card-name">射箭</div>
        <div class="game-card-desc">瞄准靶心，注意风向</div>
      </div>
      <div class="game-card ${used ? 'disabled' : ''}" data-game="horse">
        <div class="game-card-emoji">🐴</div>
        <div class="game-card-name">骑马竞速</div>
        <div class="game-card-desc">策马扬鞭赛一场</div>
      </div>
      <div class="game-card ${used ? 'disabled' : ''}" data-game="lottery">
        <div class="game-card-emoji">🎰</div>
        <div class="game-card-name">抓阄</div>
        <div class="game-card-desc">试试今日运气</div>
      </div>
      <div class="game-card ${used ? 'disabled' : ''}" data-game="pot">
        <div class="game-card-emoji">🏺</div>
        <div class="game-card-name">投壶</div>
        <div class="game-card-desc">力度控制投掷</div>
      </div>
      <div class="game-card ${used ? 'disabled' : ''}" data-game="prayer">
        <div class="game-card-emoji">🙏</div>
        <div class="game-card-name">求神拜佛</div>
        <div class="game-card-desc">上三炷香，心诚则灵</div>
      </div>
    </div>
  `;

  panel.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', () => {
      if (game.minigameUsedThisYear) {
        showToast('⏸️ 今年已玩过游戏，明年再来！');
        return;
      }
      openMinigame(card.dataset.game);
    });
  });
}

// ---------- Spending Tab ----------
function renderSpendingTab() {
  const panel = $('#tab-spending');
  const options = game.getSpendingOptions();

  if (options.length === 0) {
    panel.innerHTML = `
      <div class="section-title">🛒 挥金如土</div>
      <div class="empty-state">暂无可花费的项目</div>
    `;
    return;
  }

  const html = options.map(opt => `
    <div class="spending-card ${opt.enabled ? '' : 'disabled'}" data-id="${opt.id}">
      <div class="spending-emoji">${opt.emoji}</div>
      <div class="spending-info">
        <div class="spending-name">${opt.name}</div>
        <div class="spending-desc">${opt.desc}</div>
      </div>
      <button class="btn btn-sm ${opt.enabled ? 'btn-primary' : 'btn-outline'}" ${opt.enabled ? '' : 'disabled'}>
        ${opt.enabled ? '购买' : opt.disabledReason}
      </button>
    </div>
  `).join('');

  panel.innerHTML = `
    <div class="section-title">🛒 挥金如土</div>
    <div class="spending-list">${html}</div>
  `;

  panel.querySelectorAll('.spending-card').forEach(card => {
    const btn = card.querySelector('button');
    if (!btn.disabled) {
      btn.addEventListener('click', () => {
        const id = card.dataset.id;
        const result = game.executeSpending(id);
        if (result) {
          showToast(result);
          updateHeader(); // update money
          renderSpendingTab(); // re-render to update enablement
          renderCareerTab(); // update rank if bought
        }
      });
    }
  });
}

// Minigame state check
let currentMinigame = null;

function openMinigame(type, customCallback) {
  const modal = $('#minigame-modal');
  const content = $('#minigame-content');
  if (currentMinigame && currentMinigame.cleanup) {
    currentMinigame.cleanup();
    currentMinigame = null;
  }

  modal.classList.add('active');

  const onComplete = customCallback || ((won, effects) => {
    if (effects) game.applyEffects(effects);
    game.minigameUsedThisYear = true;
    setTimeout(() => {
      if (currentMinigame && currentMinigame.cleanup) {
        currentMinigame.cleanup();
        currentMinigame = null;
      }
      updatePortrait();
      updateHeader();
      renderTabContent('minigames');
    }, 500);
  });

  switch (type) {
    case 'archery': currentMinigame = createArcheryGame(content, onComplete); break;
    case 'horse': currentMinigame = createHorseRaceGame(content, onComplete); break;
    case 'lottery': currentMinigame = createLotteryGame(content, onComplete); break;
    case 'pot': currentMinigame = createPotThrowGame(content, onComplete); break;
    case 'prayer': currentMinigame = createPrayerGame(content, onComplete); break;
    case 'exam': currentMinigame = createExamGame(content, onComplete); break;
  }
}

$('#btn-close-modal').addEventListener('click', () => {
  if (currentMinigame && currentMinigame.cleanup) {
    currentMinigame.cleanup();
    currentMinigame = null;
  }
  $('#minigame-modal').classList.remove('active');
});

// ---------- Career Modal ----------
function showCareerModal(careers) {
  const modal = $('#career-modal');
  modal.classList.add('active');
  const container = $('#career-choices');
  container.innerHTML = `
    <div class="career-grid">
    ${careers.map(c => `
        <div class="career-card" data-cid="${c.id}">
          <div class="career-card-emoji">${c.emoji}</div>
          <div class="career-card-name">${c.name}</div>
          <div class="career-card-desc">${c.desc}</div>
          <div class="career-card-income">${c.levels[0].income[0]}-${c.levels[0].income[1]} 两/年起</div>
          <div class="career-card-desc" style="margin-top:0.2rem;">${c.levels.length} 个等级</div>
        </div>
      `).join('')}
    </div>
  `;
  container.querySelectorAll('.career-card').forEach(card => {
    card.addEventListener('click', () => {
      game.chooseCareer(card.dataset.cid);
      modal.classList.remove('active');
      updatePortrait();
      if (activeTab === 'career') renderCareerTab();
    });
  });
}

// ---------- Marriage Modal ----------
function showMarriageModal(mode) {
  const modal = $('#marriage-modal');
  modal.classList.add('active');
  const container = $('#marriage-content');
  const candidates = game.generateMarriageCandidates();
  const genderLabel = game.character.gender === '男' ? '姑娘' : '公子';
  const isConcubine = mode === 'concubine';

  function renderCandidates() {
    container.innerHTML = `
      <p style="text-align:center;margin-bottom:0.8rem;color:var(--ink-light);font-size:0.9rem;">
        ${isConcubine ? `有人为你物色了几位美人，可纳为妾室（已有${game.character.spouses.length}位妻妾）：` : `媒人为你物色了几位${genderLabel}，看中哪位便可求亲：`}
      </p>
      ${candidates.map((c, i) => {
      const pct = Math.round(c.successRate * 100);
      const pctColor = pct >= 70 ? 'var(--green-muted)' : pct >= 50 ? 'var(--gold-accent)' : 'var(--red-accent)';
      return `
        <div class="marriage-option" data-i="${i}">
          <span class="marriage-emoji">${c.gender === '女' ? '👩' : '👨'}</span>
          <div style="flex:1">
            <div class="marriage-name">${c.name}</div>
            <div class="marriage-detail">${c.bg} · ${c.trait} · ${c.age}岁</div>
            <div class="marriage-detail" style="font-size:0.75rem;">${c.bgDesc}</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.78rem;color:${pctColor};font-weight:600;">成功率 ${pct}%</div>
            <button class="btn btn-sm btn-primary" data-court="${i}" style="margin-top:0.2rem;font-size:0.75rem;padding:0.2rem 0.6rem;">💌 ${isConcubine ? '纳妾' : '求亲'}</button>
          </div>
        </div>`;
    }).join('')}
      <div class="marriage-option" data-i="decline" style="justify-content:center;">
        <span style="color:var(--ink-light);">🚫 暂不考虑</span>
      </div>
    `;

    // Court button handlers
    container.querySelectorAll('[data-court]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const i = parseInt(btn.dataset.court);
        const result = game.courtMarriage(candidates[i]);
        if (result.success) {
          showToast(result.msg);
          modal.classList.remove('active');
          updatePortrait();
          if (activeTab === 'family') renderFamilyTab();
        } else {
          showToast(result.msg);
          // Remove rejected candidate
          candidates.splice(i, 1);
          if (candidates.length === 0) {
            modal.classList.remove('active');
            game.declineMarriage();
          } else {
            renderCandidates();
          }
        }
      });
    });

    // Decline handler
    container.querySelector('[data-i="decline"]')?.addEventListener('click', () => {
      game.declineMarriage();
      modal.classList.remove('active');
    });
  }

  renderCandidates();
}

// ---------- Death Screen ----------
function showDeathScreen() {
  const c = game.character;
  const rating = game.getLifeRating();
  const score = game.getLifeScore();
  const heirs = game.getHeirs();

  showScreen('death');
  $('#death-summary').innerHTML = `
    <p style="text-align:center;font-size:1rem;margin-bottom:1rem;color:var(--ink-medium);">${c.deathCause}</p>
    <div class="death-stat-row"><span>姓名</span><span>${c.name}</span></div>
    <div class="death-stat-row"><span>性别</span><span>${c.gender}</span></div>
    <div class="death-stat-row"><span>享年</span><span>${c.age} 岁</span></div>
    <div class="death-stat-row"><span>朝代</span><span>${c.dynasty}</span></div>
    <div class="death-stat-row"><span>职业</span><span>${c.getCareerTitle()}</span></div>
    <div class="death-stat-row"><span>遗产</span><span>${c.money} 两</span></div>
    <div class="death-stat-row"><span>子女</span><span>${c.children.length} 人</span></div>
    <div class="death-stat-row"><span>妻妾</span><span>${c.spouses.length} 人</span></div>
    <div class="death-stat-row"><span>声望</span><span>${c.reputation}</span></div>
    <div class="death-stat-row" style="border-bottom:2px solid var(--gold-soft);padding-bottom:0.4rem;">
      <span>人生评分</span><span style="color:var(--gold-accent);font-weight:700;">${score} 分</span>
    </div>
    <p style="text-align:center;margin-top:0.8rem;font-size:1.2rem;">${rating.emoji} ${rating.text}</p>

    ${c.lifeEvents.length > 0 ? `
      <div class="section-title" style="cursor:pointer;user-select:none;" id="timeline-toggle">📜 一生大事记 <span style="font-size:0.8rem;color:var(--ink-light);">(点击展开/收起)</span></div>
      <div class="life-timeline" id="life-timeline" style="display:none;">
        ${c.lifeEvents.map(e => `<div class="timeline-item"><span class="timeline-age">${e.age}岁</span><span>${e.text}</span></div>`).join('')}
      </div>
    ` : ''}
  `;

  // Toggle timeline
  const toggle = $('#timeline-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const tl = $('#life-timeline');
      tl.style.display = tl.style.display === 'none' ? '' : 'none';
    });
  }

  const actions = $('#death-actions');
  actions.innerHTML = '';

  if (heirs.length > 0) {
    const p = document.createElement('p');
    p.style.cssText = 'text-align:center;width:100%;margin-bottom:0.4rem;color:var(--ink-light);font-size:0.88rem;';
    p.textContent = '选择继承人：';
    actions.appendChild(p);
    heirs.forEach(heir => {
      const card = document.createElement('div');
      card.className = 'heir-card';
      const careerName = (heir.career && CAREER_PATHS[heir.career]) ? CAREER_PATHS[heir.career].name : '无业';
      card.innerHTML = `<div class="heir-emoji">${heir.gender === '男' ? '👦' : '👧'}</div>
        <div class="heir-name">${heir.name}</div>
        <div class="heir-detail">${heir.gender} · ${heir.age}岁</div>
        <div class="heir-detail" style="color:#d35400;font-size:0.8rem;">${careerName}</div>`;
      card.addEventListener('click', () => {
        const nc = game.reborn(heir);
        game.startLife(); // Ensure state is 'living'
        showScreen('game');
        $('#event-log').innerHTML = '';
        switchTab('events');
        addEvent(`🔄 第${nc.generation}代 · ${nc.name}继承了家业`, 'important');

        // Display events from game engine (Reputation, Yin Privilege)
        if (game.yearEvents && game.yearEvents.length > 0) {
          game.yearEvents.forEach(e => addEvent(e.text, e.type));
        }

        addEvent(`💰 继承家产：${nc.money}两白银`, 'good');
        if (nc.properties.length) addEvent(`🏠 继承产业：${nc.properties.map(p => p.name).join('、')}`, 'good');
        updatePortrait();
        updateHeader();
      });
      actions.appendChild(card);
    });
  }

  const restart = document.createElement('button');
  restart.className = 'btn btn-outline';
  restart.style.cssText = 'width:100%;margin-top:0.8rem;';
  restart.textContent = '🔄 重新投胎';
  restart.addEventListener('click', () => {
    const c = game.startNewGame();
    showBirthScreen(c);
  });
  actions.appendChild(restart);
}

// ---------- Keyboard Shortcuts ----------
document.addEventListener('keydown', e => {
  if ((e.key === ' ' || e.key === 'Enter') && game.state === 'living' && !game.pendingChoices) {
    // Fix: Ensure we don't start a new game if we just died and are in death screen
    if (game.state === 'dead') return;
    const btn = $('#btn-next-year');
    if (btn && !btn.disabled) { e.preventDefault(); processNextYear(); }
  }
});

// ---------- Init ----------
console.log('🏯 古代人生 v2 - 游戏加载完成');




