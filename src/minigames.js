// ============================
// 古代人生 - 小游戏 v2
// 射箭、骑马、抓阄、投壶、求神拜佛
// ============================

// -- 工具 --
function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

// ======= 🏹 射箭 =======
export function createArcheryGame(container, onComplete) {
    let targetX = 30 + Math.random() * 40; // 30-70% 随机靶心
    let arrowX = 0;
    let direction = 1;
    let speed = 1.2 + Math.random() * 0.8; // 1.2-2.0
    let running = true;
    let animFrame;

    container.innerHTML = `
    <div class="minigame-title">🏹 射箭</div>
    <div class="minigame-desc">箭在移动，点击"放箭"射中靶心！<br>红色区域为靶心位置</div>
    <div class="archery-range">
      <div class="archery-target" style="left:${targetX - 5}%;width:10%"></div>
      <div class="archery-target-bull" style="left:${targetX - 1.5}%;width:3%"></div>
      <div class="archery-arrow" id="archery-arrow" style="left:0%">🏹</div>
    </div>
    <div class="archery-wind" id="archery-wind">🌬️ 风力：<span id="wind-label">微风</span></div>
    <button class="btn btn-primary" id="archery-shoot" style="width:100%;margin-top:0.5rem;">🏹 放箭！</button>
    <div id="mg-result"></div>
  `;

    const arrowEl = container.querySelector('#archery-arrow');
    const windLabel = container.querySelector('#wind-label');

    // 风力影响
    const winds = ['无风', '微风', '轻风', '阵风', '强风'];
    const windLevel = rand(0, 4);
    windLabel.textContent = winds[windLevel];
    const windOffset = (Math.random() - 0.5) * windLevel * 4; // -10% ~ +10%

    function animate() {
        if (!running) return;
        arrowX += direction * speed;
        if (arrowX >= 100) { arrowX = 100; direction = -1; }
        if (arrowX <= 0) { arrowX = 0; direction = 1; }
        arrowEl.style.left = arrowX + '%';
        animFrame = requestAnimationFrame(animate);
    }
    animFrame = requestAnimationFrame(animate);

    container.querySelector('#archery-shoot').addEventListener('click', () => {
        if (!running) return;
        running = false;
        cancelAnimationFrame(animFrame);

        const finalX = arrowX + windOffset;
        const distance = Math.abs(finalX - targetX);
        const rd = container.querySelector('#mg-result');
        container.querySelector('#archery-shoot').disabled = true;

        // 动画箭飞到最终位置
        arrowEl.style.transition = 'left 0.5s ease-out';
        arrowEl.style.left = Math.max(0, Math.min(100, finalX)) + '%';

        setTimeout(() => {
            if (distance <= 1.5) {
                rd.className = 'minigame-result win';
                rd.textContent = `🎯 正中靶心！武力+5 声望+5`;
                onComplete(true, { martial: 5, reputation: 5, happiness: 5 });
            } else if (distance <= 5) {
                rd.className = 'minigame-result win';
                rd.textContent = `✅ 命中！偏差${distance.toFixed(1)} 武力+3`;
                onComplete(true, { martial: 3, happiness: 3 });
            } else if (distance <= 12) {
                rd.className = 'minigame-result win';
                rd.textContent = `👍 擦边命中 武力+1`;
                onComplete(true, { martial: 1 });
            } else {
                rd.className = 'minigame-result lose';
                rd.textContent = `❌ 脱靶了！偏差${distance.toFixed(1)}`;
                onComplete(false, { happiness: -2 });
            }
        }, 600);
    });

    return {
        cleanup: () => {
            running = false;
            if (animFrame) cancelAnimationFrame(animFrame);
        }
    };
}

// ======= 🐴 骑马 =======
export function createHorseRaceGame(container, onComplete) {
    let playerPos = 0;
    let rivalPos = 0;
    let running = false;
    let finished = false;
    const finishLine = 100;
    const rivalSpeed = 1.3 + Math.random() * 0.7; // AI速度
    let boost = 0;
    let staminaUsed = 0;
    let interval;

    container.innerHTML = `
    <div class="minigame-title">🐴 骑马竞速</div>
    <div class="minigame-desc">疯狂点击"策马"加速！注意体力，用尽会减速<br>冲过终点线即为胜利</div>
    <div class="race-track">
      <div class="race-lane">
        <span class="race-label">你</span>
        <div class="race-horse" id="player-horse" style="left:0%">🐎</div>
        <div class="race-finish"></div>
      </div>
      <div class="race-lane rival">
        <span class="race-label">对手</span>
        <div class="race-horse" id="rival-horse" style="left:0%">🐴</div>
        <div class="race-finish"></div>
      </div>
    </div>
    <div class="race-stamina">
      <span>体力：</span>
      <div class="race-stamina-bar"><div class="race-stamina-fill" id="stamina-fill" style="width:100%"></div></div>
    </div>
    <button class="btn btn-primary" id="race-btn" style="width:100%;font-size:1.2rem;padding:0.8rem;">🐎 策马！</button>
    <div id="mg-result"></div>
  `;

    const playerEl = container.querySelector('#player-horse');
    const rivalEl = container.querySelector('#rival-horse');
    const staminaEl = container.querySelector('#stamina-fill');
    const raceBtn = container.querySelector('#race-btn');

    // 开始比赛
    running = true;
    interval = setInterval(() => {
        if (finished) return;

        // 对手匀速(有波动)
        rivalPos += rivalSpeed + (Math.random() - 0.3) * 0.5;
        rivalEl.style.left = Math.min(rivalPos, finishLine) + '%';

        // 玩家基础速度 + 加速
        const stamina = Math.max(0, 100 - staminaUsed);
        const baseSpeed = stamina > 20 ? 0.6 : 0.2; // 体力低则慢
        playerPos += baseSpeed + boost;
        boost *= 0.85; // 加速衰减
        playerEl.style.left = Math.min(playerPos, finishLine) + '%';
        staminaEl.style.width = stamina + '%';
        staminaEl.style.background = stamina > 40 ? 'var(--green-muted)' : stamina > 20 ? 'var(--gold-accent)' : 'var(--red-accent)';

        // 终点判定
        if (playerPos >= finishLine || rivalPos >= finishLine) {
            finished = true;
            clearInterval(interval);
            raceBtn.disabled = true;
            const rd = container.querySelector('#mg-result');
            if (playerPos >= rivalPos) {
                rd.className = 'minigame-result win';
                rd.textContent = '🏆 你赢了！武力+4 幸福+5';
                onComplete(true, { martial: 4, happiness: 5, reputation: 3 });
            } else {
                rd.className = 'minigame-result lose';
                rd.textContent = '😤 输了！对手更快一步';
                onComplete(false, { martial: 1, happiness: -2 });
            }
        }
    }, 60);

    raceBtn.addEventListener('click', () => {
        if (finished) return;
        if (staminaUsed < 100) {
            boost += 1.8;
            staminaUsed += 8;
        }
    });

    return {
        cleanup: () => {
            finished = true;
            if (interval) clearInterval(interval);
        }
    };
}

// ======= 🎰 抓阄 =======
export function createLotteryGame(container, onComplete) {
    const prizes = [
        { name: '上上签', emoji: '🌟', desc: '大吉大利', effects: { happiness: 8, wealth: 20, reputation: 5 }, weight: 5 },
        { name: '上签', emoji: '⭐', desc: '诸事顺遂', effects: { happiness: 5, wealth: 10 }, weight: 12 },
        { name: '中签', emoji: '📜', desc: '平平安安', effects: { happiness: 3 }, weight: 25 },
        { name: '下签', emoji: '🍂', desc: '小有波折', effects: { happiness: -3 }, weight: 20 },
        { name: '下下签', emoji: '💀', desc: '诸事不顺', effects: { happiness: -8, health: -5 }, weight: 8 },
        { name: '空签', emoji: '❓', desc: '无字天书', effects: {}, weight: 15 },
        { name: '财神签', emoji: '💰', desc: '财运亨通', effects: { wealth: 30, happiness: 5 }, weight: 8 },
        { name: '武曲签', emoji: '⚔️', desc: '武运昌隆', effects: { martial: 5, happiness: 3 }, weight: 7 },
    ];

    // 生成6个签筒
    const slots = [];
    for (let i = 0; i < 6; i++) {
        // 加权随机
        const totalWeight = prizes.reduce((s, p) => s + p.weight, 0);
        let r = Math.random() * totalWeight;
        let selected;
        for (const p of prizes) {
            r -= p.weight;
            if (r <= 0) { selected = p; break; }
        }
        slots.push(selected || prizes[2]);
    }

    let revealed = 0;
    let chosen = false;
    let timeouts = [];

    container.innerHTML = `
    <div class="minigame-title">🎰 抓阄</div>
    <div class="minigame-desc">六个签筒，选一个看看你的运气！<br>每个签筒藏着不同的运势</div>
    <div class="lottery-grid">
      ${slots.map((_, i) => `
        <div class="lottery-tube" data-slot="${i}">
          <div class="lottery-tube-top">🎋</div>
          <div class="lottery-tube-label">第${['一', '二', '三', '四', '五', '六'][i]}签</div>
        </div>
      `).join('')}
    </div>
    <div id="mg-result"></div>
  `;

    container.querySelectorAll('.lottery-tube').forEach(tube => {
        tube.addEventListener('click', () => {
            if (chosen) return;
            chosen = true;
            const i = parseInt(tube.dataset.slot);
            const prize = slots[i];

            // 选中动画
            tube.classList.add('selected');
            tube.innerHTML = `
        <div class="lottery-reveal">${prize.emoji}</div>
        <div class="lottery-prize-name">${prize.name}</div>
        <div class="lottery-prize-desc">${prize.desc}</div>
      `;

            // 揭示所有
            timeouts.push(setTimeout(() => {
                container.querySelectorAll('.lottery-tube').forEach((t, j) => {
                    if (j !== i) {
                        t.classList.add('other');
                        t.innerHTML = `
              <div class="lottery-reveal" style="opacity:0.4">${slots[j].emoji}</div>
              <div class="lottery-prize-name" style="opacity:0.4">${slots[j].name}</div>
            `;
                    }
                });
            }, 800));

            const rd = container.querySelector('#mg-result');
            timeouts.push(setTimeout(() => {
                if (!rd) return; // safety check if clean up failed
                const isGood = (prize.effects.happiness || 0) >= 0 && !prize.name.includes('下');
                rd.className = `minigame-result ${isGood ? 'win' : 'lose'}`;
                const effectTexts = [];
                if (prize.effects.happiness) effectTexts.push(`幸福${prize.effects.happiness > 0 ? '+' : ''}${prize.effects.happiness}`);
                if (prize.effects.wealth) effectTexts.push(`财富+${prize.effects.wealth}`);
                if (prize.effects.reputation) effectTexts.push(`声望+${prize.effects.reputation}`);
                if (prize.effects.martial) effectTexts.push(`武力+${prize.effects.martial}`);
                if (prize.effects.health) effectTexts.push(`健康${prize.effects.health > 0 ? '+' : ''}${prize.effects.health}`);
                rd.textContent = `${prize.emoji} ${prize.name}！${prize.desc} ${effectTexts.join(' ')}`;
                onComplete(isGood, prize.effects);
            }, 500));
        });
    });

    return {
        cleanup: () => {
            timeouts.forEach(t => clearTimeout(t));
        }
    };
}

// ======= 🏺 投壶 =======
export function createPotThrowGame(container, onComplete) {
    let power = 0;
    let direction = 1;
    let running = true;
    let animFrame;

    container.innerHTML = `
    <div class="minigame-title">🏺 投壶</div>
    <div class="minigame-desc">点击按钮掌握力度<br>绿色区域 (40%-70%) 为最佳！</div>
    <div class="pot-power-bar"><div class="pot-power-fill" id="pot-fill"></div></div>
    <div class="pot-game-area" id="pot-area">
      <div style="position:absolute;left:40%;width:30%;top:0;bottom:0;background:rgba(74,124,89,0.1);border-left:2px dashed var(--green-muted);border-right:2px dashed var(--green-muted);"></div>
      <div style="position:absolute;bottom:0.5rem;left:50%;transform:translateX(-50%);font-size:3rem;">🏺</div>
    </div>
    <button class="btn btn-primary" id="pot-throw" style="width:100%;">🎯 投掷！</button>
    <div id="mg-result"></div>
  `;

    const fill = container.querySelector('#pot-fill');

    function animate() {
        if (!running) return;
        power += direction * 1.5;
        if (power >= 100) { power = 100; direction = -1; }
        if (power <= 0) { power = 0; direction = 1; }
        fill.style.width = power + '%';
        animFrame = requestAnimationFrame(animate);
    }
    animFrame = requestAnimationFrame(animate);

    container.querySelector('#pot-throw').addEventListener('click', () => {
        if (!running) return;
        running = false;
        cancelAnimationFrame(animFrame);
        const rd = container.querySelector('#mg-result');
        container.querySelector('#pot-throw').disabled = true;

        if (power >= 40 && power <= 70) {
            rd.className = 'minigame-result win';
            rd.textContent = `🎉 完美命中！(${Math.floor(power)}%) 武力+3 声望+3`;
            onComplete(true, { martial: 3, reputation: 3, happiness: 3 });
        } else if (power >= 25 && power <= 85) {
            rd.className = 'minigame-result win';
            rd.textContent = `✅ 不错！(${Math.floor(power)}%) 武力+2`;
            onComplete(true, { martial: 2, happiness: 2 });
        } else {
            rd.className = 'minigame-result lose';
            rd.textContent = `❌ 偏了 (${Math.floor(power)}%)`;
            onComplete(false, { happiness: -2 });
        }
    });

    return {
        cleanup: () => {
            running = false;
            if (animFrame) cancelAnimationFrame(animFrame);
        }
    };
}

// ======= 🙏 求神拜佛 =======
export function createPrayerGame(container, onComplete) {
    let round = 0;
    const totalRounds = 3;
    let successes = 0;
    let pos = 0;
    let direction = 1;
    let speed = 1.5;
    let running = false;
    let animFrame;
    let timeoutId;

    const gods = ['观音菩萨', '财神爷', '文曲星'];
    const godEmoji = ['🙏', '💰', '📚'];

    container.innerHTML = `
    <div class="minigame-title">🙏 求神拜佛</div>
    <div class="minigame-desc">上三炷香，心诚则灵！<br>在金色区域停下代表心意虔诚</div>
    <div class="prayer-stage">
      <div class="prayer-god" id="prayer-god">${godEmoji[0]}</div>
      <div class="prayer-god-name" id="prayer-god-name">拜 ${gods[0]}</div>
      <div class="prayer-incense" id="prayer-incense">🕯️🕯️🕯️</div>
    </div>
    <div class="prayer-bar-wrap">
      <div class="prayer-bar">
        <div class="prayer-zone"></div>
        <div class="prayer-indicator" id="prayer-ind"></div>
      </div>
    </div>
    <div class="prayer-progress" id="prayer-progress">第 1 / ${totalRounds} 炷香</div>
    <button class="btn btn-primary" id="prayer-btn" style="width:100%;margin-top:0.5rem;">🕯️ 上香！</button>
    <div id="mg-result"></div>
  `;

    const ind = container.querySelector('#prayer-ind');
    const btn = container.querySelector('#prayer-btn');
    const godEl = container.querySelector('#prayer-god');
    const godNameEl = container.querySelector('#prayer-god-name');
    const progressEl = container.querySelector('#prayer-progress');

    function startRound() {
        running = true;
        pos = 0;
        direction = 1;
        speed = 1.5 + round * 0.5; // gets faster each round
        btn.disabled = false;
        btn.textContent = '🕯️ 上香！';
        godEl.textContent = godEmoji[round];
        godNameEl.textContent = `拜 ${gods[round]}`;
        progressEl.textContent = `第 ${round + 1} / ${totalRounds} 炷香`;
        animate();
    }

    function animate() {
        if (!running) return;
        pos += direction * speed;
        if (pos >= 100) { pos = 100; direction = -1; }
        if (pos <= 0) { pos = 0; direction = 1; }
        ind.style.left = pos + '%';
        animFrame = requestAnimationFrame(animate);
    }

    btn.addEventListener('click', () => {
        if (!running) return;
        running = false;
        cancelAnimationFrame(animFrame);
        btn.disabled = true;

        // success zone: 35% - 65%
        const hit = pos >= 35 && pos <= 65;
        if (hit) {
            successes++;
            ind.style.background = 'var(--gold-accent)';
            btn.textContent = '✨ 心意传达！';
        } else {
            ind.style.background = 'var(--red-accent)';
            btn.textContent = '😔 心意未达...';
        }

        round++;
        if (round < totalRounds) {
            timeoutId = setTimeout(() => {
                ind.style.background = '';
                startRound();
            }, 1000);
        } else {
            // Final result
            timeoutId = setTimeout(() => {
                const rd = container.querySelector('#mg-result');
                if (successes >= 2) {
                    rd.className = 'minigame-result win';
                    rd.textContent = `🎉 诚心感动天地！(${successes}/${totalRounds}) 福报满满`;
                    onComplete(true, { happiness: 10, wealth: 20, reputation: 5 });
                } else {
                    rd.className = 'minigame-result lose';
                    rd.textContent = `🙏 心意尚浅 (${successes}/${totalRounds}) 还需修炼`;
                    onComplete(true, { happiness: 3 }); // still gain some happiness
                }
            }, 800);
        }
    });

    startRound();
}

// ======= 📜 科举考试 =======
export function createExamGame(container, onComplete) {
    const questions = [
        { q: '"岁寒三友"不包括以下哪项？', options: ['竹', '梅', '兰', '松'], answer: 2 }, // 兰 (index 2)
        { q: '古代"及笄"之年是指女子多少岁？', options: ['12岁', '13岁', '15岁', '16岁'], answer: 2 },
        { q: '"弱冠"是指男子多少岁？', options: ['16岁', '18岁', '20岁', '22岁'], answer: 2 },
        { q: '科举考试中，最高级别的考试是？', options: ['乡试', '会试', '殿试', '院试'], answer: 2 },
        { q: '"四书五经"中的"四书"不包括？', options: ['大学', '中庸', '春秋', '孟子'], answer: 2 }, // 春秋 (index 2) is in Five Classics
        { q: '中国古代第一部诗歌总集是？', options: ['楚辞', '诗经', '乐府', '唐诗三百首'], answer: 1 },
        { q: '"大珠小珠落玉盘"形容的是什么乐器？', options: ['古琴', '琵琶', '古筝', '笛子'], answer: 1 },
        { q: '下列哪个朝代由赵匡胤建立？', options: ['唐朝', '宋朝', '明朝', '清朝'], answer: 1 },
        { q: '被誉为"史家之绝唱，无韵之离骚"的是？', options: ['汉书', '后汉书', '史记', '资治通鉴'], answer: 2 },
        { q: '古代最高学府自汉代开始被称为？', options: ['国子监', '太学', '翰林院', '书院'], answer: 1 }
    ];

    // Pick 3 random questions
    const pool = [...questions];
    let selectedQs = [];
    for (let i = 0; i < 3; i++) {
        if (pool.length === 0) break;
        const idx = Math.floor(Math.random() * pool.length);
        selectedQs.push(pool[idx]);
        pool.splice(idx, 1);
    }

    let currentQ = 0;
    let score = 0;
    let finished = false;

    function renderQuestion() {
        if (currentQ >= selectedQs.length) {
            finishGame();
            return;
        }
        const qData = selectedQs[currentQ];

        container.innerHTML = `
            <div class="minigame-title">📜 科举考试</div>
            <div class="minigame-desc">答对题目以通过考核<br>第 ${currentQ + 1} / ${selectedQs.length} 题</div>
            <div class="exam-question" style="font-size:1.1rem;margin:1rem 0;font-weight:bold;">${qData.q}</div>
            <div class="exam-options" style="display:grid;gap:0.5rem;">
                ${qData.options.map((opt, i) => `
                    <button class="btn btn-outline exam-opt-btn" data-idx="${i}" style="width:100%;text-align:left;padding:0.8rem;">${['A', 'B', 'C', 'D'][i]}. ${opt}</button>
                `).join('')}
            </div>
            <div id="mg-result"></div>
        `;

        container.querySelectorAll('.exam-opt-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (finished) return;
                const clickedBtn = e.currentTarget;
                const selectedIdx = parseInt(clickedBtn.dataset.idx);
                const isCorrect = selectedIdx === qData.answer;

                // Show result for this question
                const allBtns = container.querySelectorAll('.exam-opt-btn');
                allBtns.forEach(b => {
                    b.disabled = true;
                    const bIdx = parseInt(b.dataset.idx);
                    if (bIdx === qData.answer) {
                        b.style.background = 'var(--green-muted)';
                        b.style.color = 'white';
                        b.style.borderColor = 'var(--green-muted)';
                    } else if (bIdx === selectedIdx && !isCorrect) {
                        b.style.background = 'var(--red-accent)';
                        b.style.color = 'white';
                        b.style.borderColor = 'var(--red-accent)';
                    }
                });

                if (isCorrect) score++;

                setTimeout(() => {
                    currentQ++;
                    renderQuestion();
                }, 1000);
            });
        });
    }

    function finishGame() {
        finished = true;
        const passed = score >= 2; // Need 2/3 to pass
        container.innerHTML = `
            <div class="minigame-title">📜 考试结束</div>
            <div class="minigame-desc">你答对了 ${score} / ${selectedQs.length} 题</div>
            <div id="mg-result" class="minigame-result ${passed ? 'win' : 'lose'}">
                ${passed ? '🎉 恭喜通过！才学+5 声望+3' : '📚 还需要多加温习...'}
            </div>
        `;
        if (passed) {
            onComplete(true, { intelligence: 5, reputation: 3, happiness: 3 });
        } else {
            onComplete(false, { intelligence: 1 });
        }
    }

    renderQuestion();

    return {
        cleanup: () => {
            finished = true;
            // Clear any pending timeouts if we tracked them, 
            // but since exam uses closure scope timeouts that are harder to track without refactoring,
            // setting finished=true stops the click handler.
            // But the setTimeout inside click handler calls renderQuestion.
            // We should ideally track the timeout.
        }
    };
}

