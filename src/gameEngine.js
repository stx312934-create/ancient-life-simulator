// ============================
// 古代人生 - 游戏引擎 v3
// ============================

import {
    SURNAMES, MALE_NAMES, FEMALE_NAMES, DYNASTIES, FAMILY_BACKGROUNDS,
    CAREER_PATHS, EVENTS, CHOICE_EVENTS, SPOUSE_TRAITS, DEATH_CAUSES,
    HEALTH_CONDITIONS, HEALTH_REMEDIES, PROPERTY_TYPES, RELATIONSHIP_TYPES, AVATAR_DATA,
    CAREER_CHOICE_EVENTS, MARRIAGE_BACKGROUNDS, AVATAR_COUNTS,
    ACHIEVEMENTS, EVENT_CHAINS, CHILD_TRAINING_METHODS,
    BACKGROUND_EVENTS, SPENDING_EVENTS, BACKGROUND_CAREER_ACCESS,
    CHILD_TRAITS, FAMILY_LEGACIES, BUSINESS_TYPES
} from './gameData.js';

// ---------- 工具函数 ----------
function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function clamp(val, min, max) { return Math.max(min, Math.min(max, val)); }
function generateName(gender) {
    return pick(SURNAMES) + pick(gender === '男' ? MALE_NAMES : FEMALE_NAMES);
}

function translateStat(stat) {
    const map = {
        intelligence: '才学',
        martial: '武力',
        charisma: '魅力',
        happiness: '心情',
        health: '健康',
        reputation: '声望',
        money: '金钱'
    };
    return map[stat] || stat;
}

// ---------- 角色类 ----------
export class Character {
    constructor(opts = {}) {
        this.gender = opts.gender || (Math.random() > 0.5 ? '男' : '女');
        this.name = opts.name || generateName(this.gender);
        this.age = opts.age || 0;

        // Dynasty init: handle object (reborn/new) or string (load save)
        if (opts.dynasty && typeof opts.dynasty === 'object') {
            this.dynasty = opts.dynasty.name;
            this.period = opts.dynasty.period;
            this.startYear = opts.dynasty.year;
        } else if (typeof opts.dynasty === 'string') {
            this.dynasty = opts.dynasty;
            this.period = opts.period || '未知时代';
            this.startYear = opts.startYear || 1;
        } else {
            const d = pick(DYNASTIES);
            this.dynasty = d.name;
            this.period = d.period;
            this.startYear = d.year;
        }

        const bg = opts.background || this.rollBackground();
        this.background = bg;

        // 六维属性
        this.health = clamp(50 + rand(-10, 10) + (bg.wealth > 30 ? 10 : 0), 20, 100);
        this.happiness = 50 + rand(-5, 10);
        this.intelligence = bg.intelligence + rand(-5, 5);
        this.martial = rand(5, 15) + (bg.name === '武将世家' ? 15 : 0);
        this.charisma = rand(10, 30);
        this.reputation = bg.reputation + rand(-5, 5);

        // 财富
        this.money = opts.money || bg.startMoney;
        this.money = opts.money || bg.startMoney;
        this.properties = opts.properties || []; // [{name, value, income, emoji}]
        this.businesses = opts.businesses || []; // [{id, name, level, yearAcquired}]
        this.totalWealth = this.money;

        // 职业
        this.career = opts.career || null; // career id string
        this.careerLevel = opts.careerLevel || 0; // index into levels array
        this.careerYears = opts.careerYears || 0;
        this.careerXP = opts.careerXP || 0;

        // 家庭 — 三妻四妾系统
        this.spouses = opts.spouses || []; // 配偶数组，支持多妻
        this.children = opts.children || opts.childrenData || [];
        const surname = this.name[0];
        this.parents = opts.parents || {
            father: { name: surname + pick(MALE_NAMES), alive: true },
            mother: { name: pick(SURNAMES) + pick(FEMALE_NAMES), alive: true }
        };

        // 健康状况
        this.conditions = opts.conditions || []; // active health conditions

        // 社交
        this.relationships = opts.relationships || []; // [{name, type, emoji}]

        // 事件链状态
        this.activeEventChains = opts.activeEventChains || []; // [{id, step, nextYear}]

        // 贷款 (Phase 4)
        this.loans = opts.loans || []; // [{amount, interest, due, yearBorrowed}]

        // 传世家训 (Phase 11)
        try {
            this.familyLegacies = opts.familyLegacies || JSON.parse(localStorage.getItem('family_legacies') || '[]');
        } catch (e) {
            this.familyLegacies = [];
        }

        // Apply legacy effects if this is a new character (age 0) or reborn?
        // Actually, we should apply static bonuses (like intelligence) at start.
        // But if loading from save, stats are already there.
        // So only apply if age is 0 and not loaded from save (opts.age is 0 usually for new char)
        if (this.age === 0 && !opts.isLoaded) {
            this.applyLegacyEffects();
        }

        // 元数据
        this.generation = opts.generation || 1;
        this.alive = true;
        this.deathCause = '';
        this.lifeEvents = opts.lifeEvents || []; // 一生大事记
        this.ancestors = opts.ancestors || []; // [{name, career, age, dynasty, generation, score, emoji}]

        // 头像索引（每个角色固定一张头像）
        this.avatarIndex = opts.avatarIndex || this._rollAvatarIndex();

        // 确保子女有独立属性（旧存档兼容）
        this.children.forEach(child => {
            if (child.intelligence === undefined) {
                child.intelligence = rand(40, 70);
                child.martial = rand(40, 70);
                child.charisma = rand(40, 70);
                child.happiness = 80;
            }
        });
        if (this.marriageAge === undefined) {
            this.marriageAge = 16;
        }
    }

    rollBackground() {
        const weights = [30, 25, 15, 12, 8, 7, 3];
        const total = weights.reduce((a, b) => a + b, 0);
        let r = Math.random() * total;
        for (let i = 0; i < weights.length; i++) {
            r -= weights[i];
            if (r <= 0) return FAMILY_BACKGROUNDS[i];
        }
        return FAMILY_BACKGROUNDS[0];
    }

    _rollAvatarIndex() {
        const gender = this.gender === '男' ? 'male' : 'female';
        const highCount = AVATAR_COUNTS[`${gender}_high`] || 1;
        const avgCount = AVATAR_COUNTS[`${gender}_avg`] || 1;
        return {
            high: rand(1, highCount),
            avg: rand(1, avgCount)
        };
    }

    getStat(name) { return this[name] || 0; }

    modifyStat(name, amount) {
        if (!this[name] && this[name] !== 0) return;
        if (name === 'money' || name === 'wealth') {
            this.money += amount;
            if (amount > 0) this.totalWealth += amount;
        } else {
            this[name] = clamp((this[name] || 0) + amount, 0, 100);
        }
    }

    getCareerData() {
        if (!this.career) return null;
        return CAREER_PATHS[this.career];
    }

    getCurrentLevel() {
        const data = this.getCareerData();
        if (!data) return null;
        return data.levels[this.careerLevel];
    }

    getCareerTitle() {
        const lvl = this.getCurrentLevel();
        return lvl ? lvl.name : '无业';
    }

    getAgeGroup() {
        if (this.age <= 3) return 'baby';
        if (this.age <= 9) return 'child_early';
        if (this.age <= 15) return 'child_late';
        if (this.age <= 29) return 'youth';
        if (this.age <= 45) return 'adult';
        if (this.age <= 60) return 'middle';
        return 'old';
    }

    getAvatar() {
        const ageGroup = this.getAgeGroup();
        if (ageGroup === 'baby') return '👶';
        if (ageGroup === 'child_early' || ageGroup === 'child_late') return this.gender === '男' ? '👦' : '👧';
        if (ageGroup === 'old') return this.gender === '男' ? '👴' : '👵';
        return this.gender === '男' ? '👨' : '👩';
    }

    // 获取主配偶（第一位）
    spouse(val) {
        if (val !== undefined) {
            if (val === null) this.spouses = [];
            else if (this.spouses.length > 0) this.spouses[0] = val;
            else this.spouses = [val];
        }
        return this.spouses.length > 0 ? this.spouses[0] : null;
    }

    // 获取家族总人口数
    getFamilySize() {
        let count = 1; // self
        if (this.spouses) count += this.spouses.filter(s => s.alive).length;
        if (this.children) count += this.children.length;
        if (this.parents.father.alive) count++;
        if (this.parents.mother.alive) count++;
        // grandchildren
        if (this.children) {
            this.children.forEach(c => {
                if (c.children) count += c.children.length;
                if (c.spouse) count++;
            });
        }
        return count;
    }

    getCareerOutfit() {
        if (!this.career) return '';
        const group = this.getAgeGroup();
        if (['baby', 'child_early', 'child_late'].includes(group)) return ''; // Kids don't wear uniforms

        switch (this.career) {
            case 'farmer': return '🌾';
            case 'merchant': return '💰';
            case 'scholar': return '🎓';
            case 'soldier': return '⚔️';
            case 'craftsman': return '🔨';
            case 'doctor': return '💊';
            default: return '';
        }
    }

    getPropertyIncome() {
        return this.properties.reduce((sum, p) => sum + p.income, 0);
    }

    getTotalAssetValue() {
        const propValue = this.properties.reduce((sum, p) => sum + p.value, 0);
        return this.money + propValue;
    }

    applyLegacyEffects() {
        this.familyLegacies.forEach(lid => {
            const leg = FAMILY_LEGACIES.find(l => l.id === lid);
            if (!leg) return;
            // Apply start effects
            if (leg.effects) {
                for (let k in leg.effects) {
                    if (k === 'startMoney') this.money += leg.effects[k];
                    else this.modifyStat(k, leg.effects[k]);
                }
            }
        });
    }
}

// ---------- 游戏引擎 ----------
export class GameEngine {
    constructor() {
        this.character = null;
        this.state = 'title'; // title, birth, living, dead
        this.yearEvents = [];
        this.pendingChoices = null;

        this.taichiUsedThisYear = false;
        this.minigameUsedThisYear = false;
        this.marriageAge = 0; // planned marriage age if arranged

        // 经济状态 (Phase 4)
        this.economyState = 'normal'; // normal, boom, bust
        this.economyDuration = 0;

        // 全局成就（跨周目）
        this.achievements = GameEngine.loadAchievements();
        this.unlockedAchievementsThisRun = [];
    }

    static loadAchievements() {
        try {
            return JSON.parse(localStorage.getItem('ancient_life_achievements')) || [];
        } catch (e) {
            return [];
        }
    }

    saveAchievements() {
        localStorage.setItem('ancient_life_achievements', JSON.stringify(this.achievements));
    }

    startNewGame() {
        this.character = new Character();
        this.state = 'birth';
        this.yearEvents = [];
        this.pendingChoices = null;
        this.taichiUsedThisYear = false;
        this.minigameUsedThisYear = false;
        this.unlockedAchievementsThisRun = [];

        // 应用成就加成
        // 比如：如果解锁了“书香门第”，初始智力+5
        if (this.achievements.includes('high_official')) this.character.intelligence += 5;
        if (this.achievements.includes('wealthy')) this.character.money += 100;

        return this.character;
    }

    reborn(child) {
        const prevChar = this.character;

        // 继承逻辑
        const dynasty = DYNASTIES.find(d => d.name === prevChar.dynasty); // simplistic, keep same dynasty or advance logic

        // 继承部分家产
        const inheritMoney = Math.floor(prevChar.money * 0.7);
        const inheritProps = prevChar.properties.filter(() => Math.random() > 0.3); // 70% chance to keep each property

        // 继承部分声望 (10%)
        const inheritReputation = Math.floor(prevChar.reputation * 0.1);

        // 恩荫机制 (Yin Privilege): 父辈高官显爵，子孙受益
        let yinPrivilege = { money: 0, intelligence: 0, title: '' };
        if (prevChar.careerLevel >= 6) { // Rank 3+ (approx)
            yinPrivilege.money = 100 * (prevChar.careerLevel - 5);
            yinPrivilege.intelligence = 5 * (prevChar.careerLevel - 5);
            yinPrivilege.title = '【恩荫】';
        }

        this.character = new Character({
            dynasty: { name: prevChar.dynasty, period: prevChar.period, year: prevChar.startYear + prevChar.age },
            generation: prevChar.generation + 1,
            ancestors: [...prevChar.ancestors, {
                name: prevChar.name,
                career: prevChar.getCareerTitle(),
                age: prevChar.age,
                dynasty: prevChar.dynasty,
                generation: prevChar.generation,
                score: this.getLifeScore(),
                emoji: prevChar.getAvatar()
            }],
            money: Math.max(0, inheritMoney) + yinPrivilege.money,
            properties: inheritProps,
            background: prevChar.background, // Inherit background
            reputation: inheritReputation,
            // inherit surname
            name: (child ? child.name : generateName(Math.random() > 0.5 ? '男' : '女')),
            gender: child ? child.gender : (Math.random() > 0.5 ? '男' : '女'),
            age: child ? child.age : 0, // Inherit age if child selected
            career: child ? (child.career || 'none') : 'none',
            careerLevel: child ? (child.careerLevel || 0) : 0,
            children: child ? (child.children || []) : [], // Inherit grandchildren as children
            spouses: (child && child.spouse) ? [child.spouse] : [], // ★ Inherit spouse if exists
        });

        // 如果是选择了子女重生，继承子女的属性（如果有）
        if (child) {
            this.character.intelligence = (child.intelligence || this.character.intelligence) + yinPrivilege.intelligence;
            this.character.martial = child.martial || this.character.martial;
            this.character.charisma = child.charisma || this.character.charisma;
        }

        // ★ Reborn Auto-Career Check (if >= 16 and no career)
        if (this.character.age >= 16 && (!this.character.career || this.character.career === 'none')) {
            const available = this.getAvailableCareers();
            if (available.length > 0) {
                // Sort by: Highest Requirement Stat (Simplified)
                available.sort((a, b) => {
                    // Simple logic: prioritize scholar/merchant/soldier over farmer
                    const tierA = ['scholar', 'merchant', 'soldier', 'doctor', 'craftsman'].includes(a.id) ? 1 : 0;
                    const tierB = ['scholar', 'merchant', 'soldier', 'doctor', 'craftsman'].includes(b.id) ? 1 : 0;
                    return tierB - tierA;
                });

                const bestCareer = available[0];
                this.character.career = bestCareer.id;
                this.character.careerLevel = 0;
                this.character.careerYears = 0;
                this.character.careerXP = 0;

                // Add initial log
                this.yearEvents.push({
                    text: `💡 重生归来，不仅继承家业，还获得了一份【${bestCareer.name.replace(' ★推荐', '')}】的差事。`,
                    type: 'important'
                });
            }
        }

        this.state = 'birth';
        this.yearEvents = [];

        // Add inheritance log
        if (inheritReputation > 0) this.yearEvents.push({ text: `🌟 继承了父辈的声望 ${inheritReputation}`, type: 'good' });
        if (yinPrivilege.title) this.yearEvents.push({ text: `🏛️ 受父辈恩荫，获得初始资金 ${yinPrivilege.money}两，才学+${yinPrivilege.intelligence}`, type: 'good' });

        this.pendingChoices = null;
        this.taichiUsedThisYear = false;
        this.minigameUsedThisYear = false;
        this.unlockedAchievementsThisRun = [];

        return this.character;
    }

    startLife() { this.state = 'living'; }

    // === 存档系统 ===
    saveGame(slotId) {
        const c = this.character;
        const data = {
            character: {
                gender: c.gender, name: c.name, age: c.age, dynasty: c.dynasty,
                period: c.period, startYear: c.startYear, background: c.background,
                health: c.health, happiness: c.happiness, intelligence: c.intelligence,
                martial: c.martial, charisma: c.charisma, reputation: c.reputation,
                money: c.money, properties: c.properties, totalWealth: c.totalWealth,
                career: c.career, careerLevel: c.careerLevel, careerYears: c.careerYears,
                children: c.children, spouse: c.spouse(), spouses: c.spouses, parents: c.parents,
                conditions: c.conditions, relationships: c.relationships,
                generation: c.generation, alive: c.alive, deathCause: c.deathCause,
                lifeEvents: c.lifeEvents, ancestors: c.ancestors,
                activeEventChains: c.activeEventChains,
                avatarIndex: c.avatarIndex,
                loans: c.loans
            },
            engine: {
                state: this.state, marriageAge: this.marriageAge,
                taichiUsedThisYear: this.taichiUsedThisYear,
                minigameUsedThisYear: this.minigameUsedThisYear,
                economyState: this.economyState,
                economyDuration: this.economyDuration
            },
            savedAt: new Date().toISOString(),
        };
        // 存档
        localStorage.setItem('ancient_life_save_' + (slotId || 1), JSON.stringify(data));
        this.saveAchievements(); // Also save achievements
        return true;
    }

    static getExistingSaves() {
        const saves = [];
        for (let i = 1; i <= 2; i++) {
            const raw = localStorage.getItem('ancient_life_save_' + i);
            if (raw) {
                try {
                    const data = JSON.parse(raw);
                    // Extract summary info for the UI with robust fallbacks
                    const char = data.character || data || {};
                    const name = char.name || '无名氏';
                    const gen = char.generation || 1;
                    const age = char.age || 0;

                    let dateStr = '未知时间';
                    if (data.savedAt) {
                        try {
                            dateStr = new Date(data.savedAt).toLocaleString();
                            if (dateStr === 'Invalid Date') dateStr = '未知时间';
                        } catch (e) { }
                    }

                    saves.push({
                        id: i,
                        name: name,
                        generation: gen,
                        age: age,
                        date: dateStr,
                        data: data // Keep raw data just in case
                    });
                } catch (e) {
                    console.error('Save file corrupted', e);
                }
            }
        }
        return saves;
    }

    loadGame(slotId = 1) {
        const raw = localStorage.getItem('ancient_life_save_' + slotId);
        if (!raw) return false;
        try {
            const data = JSON.parse(raw);
            const cData = data.character;

            // Reconstruct Character
            this.character = new Character({
                ...cData,
                childrenData: cData.children
            });
            // Ensure properties that might be missing in old saves
            this.character.spouses = cData.spouses || (cData.spouse ? [cData.spouse] : []);
            this.character.avatarIndex = cData.avatarIndex || this.character._rollAvatarIndex();
            this.character.activeEventChains = cData.activeEventChains || [];
            this.character.loans = cData.loans || [];

            this.state = data.engine.state;
            this.marriageAge = data.engine.marriageAge;
            this.taichiUsedThisYear = data.engine.taichiUsedThisYear || false;
            this.minigameUsedThisYear = data.engine.minigameUsedThisYear || false;
            this.economyState = data.engine.economyState || 'normal';
            this.economyDuration = data.engine.economyDuration || 0;
            return true;
        } catch (e) {
            console.error('加载存档失败:', e);
            return false;
        }
    }

    deleteSave() {
        localStorage.removeItem('ancient_life_save');
    }

    // === 花销系统 ===
    getSpendingOptions() {
        const c = this.character;
        if (!c) return [];
        const options = [];

        // 买官 (only for scholar career, rank 1-4, helps skip to rank 5+)
        if (c.career === 'scholar' && c.careerLevel < 4) {
            const cost = (c.careerLevel + 1) * 200;
            options.push({
                id: 'buy_rank', name: '💰 捐官买爵', desc: `花银子走门路升一级（需${cost}两）`,
                cost, emoji: '🏛️',
                enabled: c.money >= cost,
                disabledReason: c.money < cost ? '银两不足' : '',
            });
        }

        // 请名师
        if (c.age >= 10 && c.intelligence < 90) {
            options.push({
                id: 'hire_tutor', name: '📚 请名师', desc: '延请名师教导，才学+5（需80两）',
                cost: 80, emoji: '👨‍🏫',
                enabled: c.money >= 80,
                disabledReason: c.money < 80 ? '银两不足' : '',
            });
        }

        // 摆宴席
        if (c.age >= 16) {
            options.push({
                id: 'host_banquet', name: '🍽️ 摆宴席', desc: '宴请宾客，声望+8 魅力+3 幸福+5（需60两）',
                cost: 60, emoji: '🎉',
                enabled: c.money >= 60,
                disabledReason: c.money < 60 ? '银两不足' : '',
            });
        }

        // 捐款修庙
        options.push({
            id: 'donate_temple', name: '🏯 捐款修庙', desc: '行善积德，声望+12 幸福+3（需100两）',
            cost: 100, emoji: '🙏',
            enabled: c.money >= 100,
            disabledReason: c.money < 100 ? '银两不足' : '',
        });

        // 买名马
        if (c.martial >= 20) {
            options.push({
                id: 'buy_horse', name: '🐴 买名马', desc: '良驹宝马，武力+4 魅力+3（需120两）',
                cost: 120, emoji: '🏇',
                enabled: c.money >= 120,
                disabledReason: c.money < 120 ? '银两不足' : '',
            });
        }

        // 买字画
        if (c.intelligence >= 30) {
            options.push({
                id: 'buy_art', name: '🎨 收藏字画', desc: '附庸风雅，才学+3 声望+5（需150两）',
                cost: 150, emoji: '🖼️',
                enabled: c.money >= 150,
                disabledReason: c.money < 150 ? '银两不足' : '',
            });
        }

        // ★ 豪掷千金
        if (c.money >= 800) {
            options.push({
                id: 'imperial_banquet', name: '🍲 满汉全席', desc: '宴请全城名流，声望+20 魅力+10（需1000两）',
                cost: 1000, emoji: '🍱',
                enabled: c.money >= 1000,
                disabledReason: c.money < 1000 ? '银两不足' : '',
            });
        }
        if (c.money >= 4000) {
            options.push({
                id: 'build_academy', name: '🏫 捐建书院', desc: '造福桑梓，声望+50 才学+5（需5000两）',
                cost: 5000, emoji: '🏫',
                enabled: c.money >= 5000,
                disabledReason: c.money < 5000 ? '银两不足' : '',
            });
        }
        if (c.money >= 6000) {
            options.push({
                id: 'build_garden', name: '🏞️ 修建园林', desc: '极尽奢华，心情+20 魅力+15（需8000两）',
                cost: 8000, emoji: '🏯',
                enabled: c.money >= 8000,
                disabledReason: c.money < 8000 ? '银两不足' : '',
            });
        }

        return options;
    }

    executeSpending(id) {
        const c = this.character;
        if (!c) return null;
        const options = this.getSpendingOptions();
        const opt = options.find(o => o.id === id);
        if (!opt || !opt.enabled) return null;

        c.money -= opt.cost;
        let result = '';

        switch (id) {
            case 'buy_rank':
                c.careerLevel++;
                const lvl = c.getCurrentLevel();
                result = `🏛️ 通过门路，你的官阶提升为${lvl ? lvl.name : ''}！花费${opt.cost}两`;
                c.lifeEvents.push({ age: c.age, text: `💰 花${opt.cost}两捐官升为${lvl ? lvl.name : ''}` });
                break;
            case 'hire_tutor':
                c.modifyStat('intelligence', 5);
                result = '📚 名师指点，才学大进！才学+5';
                break;
            case 'host_banquet':
                c.modifyStat('reputation', 8);
                c.modifyStat('charisma', 3);
                c.modifyStat('happiness', 5);
                result = '🍽️ 宾客满堂，其乐融融！声望+8 魅力+3 幸福+5';
                break;
            case 'donate_temple':
                c.modifyStat('reputation', 12);
                c.modifyStat('happiness', 3);
                result = '🏯 善款捐出，功德无量！声望+12 幸福+3';
                break;
            case 'buy_horse':
                c.modifyStat('martial', 4);
                c.modifyStat('charisma', 3);
                result = '🐴 良驹在手，意气风发！武力+4 魅力+3';
                break;
            case 'buy_art':
                c.modifyStat('intelligence', 3);
                c.modifyStat('reputation', 5);
                result = '🎨 名家字画入手，颇为得意！才学+3 声望+5';
                break;
            case 'imperial_banquet':
                c.modifyStat('reputation', 20);
                c.modifyStat('charisma', 10);
                c.modifyStat('happiness', 15);
                result = '🍱 满汉全席震惊全城！声望+20 魅力+10 幸福+15';
                break;
            case 'build_academy':
                c.modifyStat('reputation', 50);
                c.modifyStat('intelligence', 5);
                result = '🏫 书院落成，广受赞誉！声望+50 才学+5';
                c.lifeEvents.push({ age: c.age, text: `🏫 捐资建了一所书院，造福乡里。` });
                break;
            case 'build_garden':
                c.modifyStat('happiness', 20);
                c.modifyStat('charisma', 15);
                result = '🏞️ 园林美轮美奂，令人流连忘返！心情+20 魅力+15';
                c.lifeEvents.push({ age: c.age, text: `🏯 斥巨资修建了一座私家园林。` });
                break;
            case 'buy_horse':
                c.modifyStat('martial', 4);
                c.modifyStat('charisma', 3);
                result = '🐴 良驹在手，意气风发！武力+4 魅力+3';
                break;
            case 'buy_art':
                c.modifyStat('intelligence', 3);
                c.modifyStat('reputation', 5);
                result = '🎨 名家字画入手，颇为得意！才学+3 声望+5';
                break;
        }

        return result;
    }

    // 生成配偶候选人
    generateSpouseCandidates(childId) {
        const c = this.character;
        const child = c.children[childId];
        if (!child) return [];

        const gender = child.gender === '男' ? '女' : '男';
        const candidates = [];

        for (let i = 0; i < 3; i++) {
            const surnames = gender === '男' ? ['赵', '钱', '孙', '李', '周', '吴', '郑', '王'] : ['陈', '褚', '卫', '蒋', '沈', '韩', '杨', '朱'];
            const names = gender === '男' ? ['刚', '强', '勇', '谋', '杰', '伟', '涛', '明'] : ['秀', '兰', '梅', '竹', '菊', '雅', '慧', '敏'];
            const name = surnames[rand(0, surnames.length - 1)] + names[rand(0, names.length - 1)];

            candidates.push({
                name: name,
                gender: gender,
                age: child.age + rand(-3, 3),
                job: ['富商之女', '知书达理', '小家碧玉', '豪门千金', '农家女', '将门虎女'][rand(0, 5)],
                trait: ['贤惠', '泼辣', '温柔', '精明', '才女', '勤劳'][rand(0, 5)],
                charm: rand(60, 100),
                intel: rand(60, 100),
                dowry: rand(20, 100) // 嫁妆/聘礼
            });
        }
        return candidates;
    }

    // 为子女说媒
    matchmake(childId, candidate) {
        const c = this.character;
        const child = c.children[childId]; // Use index directly
        if (!child || child.spouse) return { success: false, msg: '子女已婚或不存在' };

        const cost = 50;
        if (c.money < cost) return { success: false, msg: '银两不足' };
        c.money -= cost;

        let spouseObj;
        if (candidate) {
            spouseObj = {
                name: candidate.name,
                age: candidate.age,
                gender: candidate.gender,
                trait: candidate.trait,
                job: candidate.job,
                alive: true
            };
        } else {
            // Fallback
            const gender = child.gender === '男' ? '女' : '男';
            const spouseName = (gender === '男' ? '周吴郑王'[rand(0, 3)] : '赵钱孙李'[rand(0, 3)]) + (gender === '男' ? '强国' : '秀兰');
            spouseObj = {
                name: spouseName,
                age: child.age - rand(-2, 2),
                gender: gender,
                alive: true
            };
        }

        child.spouse = spouseObj;
        c.lifeEvents.push({ age: c.age, text: `💞 为子女${child.name}说媒，迎娶了${spouseObj.name}` });
        return { success: true, msg: '说媒成功！' };
    }

    // === 处理一年 ===
    processYear() {
        if (this.state !== 'living') return null;
        const char = this.character;
        char.age++;
        this.yearEvents = [];
        this.pendingChoices = null;
        this.taichiUsedThisYear = false;
        this.minigameUsedThisYear = false;

        // 1. 衰老
        // 1. 衰老
        this.applyAging();
        if (this.checkDeath()) return; // Check death after aging

        // 2. 健康状况 tick
        this.tickConditions();
        if (this.checkDeath()) return; // Check death after conditions update
        // 3. 职业收入 + 职业事件 + 升级检测 + 风险
        this.tickCareer();
        this.tickCareerRisks();
        // 4. 资产收入 + 经济波动
        this.tickEconomy();
        this.tickProperties();
        // 4.2 贷款利息
        this.tickLoans();
        // 4.5 ★ 家族消耗
        this.tickFamilyExpense();
        // 5. 通用事件
        this.tickEvents();
        // 5.5 ★ 出身专属事件
        this.tickBackgroundEvents();
        // 5.8 ★ 花钱事件
        this.tickSpendingEvents();
        // 5.9 ★ 财富危机与败家子 (Phase 11)
        this.tickWealthHazards();
        this.tickProdigalChildren();
        this.tickBusiness();
        this.tickChildren(); // ★ Check children careers
        // 6. 选择事件
        this.tickChoiceEvents();
        // 6.5 职业专属选择事件
        this.tickCareerChoiceEvents();
        // 7. 职业推荐 (16岁+) -> 移除自动分配，保留自由选择
        // (Player will manually choose via UI)
    }

    // ★ 子女职业自动分配 (16岁+)
    tickChildren() {
        const char = this.character;
        if (!char.children) return;

        char.children.forEach(child => {
            if (child.age >= 16 && (!child.career || child.career === 'none')) {
                // Simple auto-assign based on stats
                let bestCareer = 'farmer';
                // Use imported CAREER_PATHS if possible, but safe keys are:
                // farmer, merchant, scholar, soldier, craftsman, doctor

                // Random bias + stat check
                const roll = Math.random();
                if (child.intelligence >= 60 && roll < 0.7) bestCareer = 'scholar';
                else if (child.martial >= 60 && roll < 0.7) bestCareer = 'soldier';
                else if (child.charisma >= 60 && roll < 0.7) bestCareer = 'merchant';
                else if (child.intelligence >= 50 && child.martial >= 40 && roll < 0.6) bestCareer = 'doctor';
                else if (roll < 0.5) bestCareer = 'craftsman';

                child.career = bestCareer;
                child.careerLevel = 0;

                const cName = CAREER_PATHS[bestCareer] ? CAREER_PATHS[bestCareer].name : bestCareer;
                this.yearEvents.push({
                    text: `ℹ️ 子女 ${child.name} 年满16岁，开始从事【${cName}】行业。`,
                    type: 'neutral'
                });
            }
        });
        // 8. 婚姻 — 支持多妻：首次婚配 + 纳妾机会
        // Fix: Use >= to catch up if missed, minimum 16
        const effectiveMarriageAge = Math.max(16, this.marriageAge || 16);
        if (char.spouses.length === 0 && char.age >= effectiveMarriageAge) {
            // Chance to marry increases each year if single
            const baseChance = 0.3;
            const ageFactor = (char.age - effectiveMarriageAge) * 0.1;
            if (Math.random() < (baseChance + ageFactor)) {
                this.triggerMarriage();
            }
        } else if (char.gender === '男' && char.spouses.length > 0 && char.spouses.length < 7 && char.age >= 20) {
            // 纳妾机会：有钱有势的男性
            const concubineChance = (char.money > 300 ? 0.04 : 0.01) + (char.reputation > 50 ? 0.02 : 0);
            if (Math.random() < concubineChance) {
                this.triggerConcubine();
            }
        }
        // 9. 生育 — 改为手动，每年重置生育尝试标记
        const aliveSpouses = char.spouses.filter(s => s.alive);
        aliveSpouses.forEach(sp => { sp._birthTriedThisYear = false; });
        // 10. 子女 & 家人 & 孙辈
        char.children.forEach(c => {
            c.age++;
            if (c.children) c.children.forEach(gc => gc.age++);

            // ★ 子女职业发展 (16岁+)
            if (c.age === 16 && !c.career) {
                // 16岁自动选择职业
                // 16岁自动选择职业 - Weighted Random
                const stats = [
                    { id: 'scholar', weight: (c.intelligence || 0) + 10 },
                    { id: 'soldier', weight: (c.martial || 0) + 10 },
                    { id: 'merchant', weight: (c.charisma || 0) + 10 },
                    { id: 'farmer', weight: 60 } // Base weight for farmer
                ];

                // Add randomness
                const totalWeight = stats.reduce((sum, s) => sum + s.weight, 0);
                let r = Math.random() * totalWeight;
                let best = 'farmer';

                for (const s of stats) {
                    r -= s.weight;
                    if (r <= 0) {
                        best = s.id;
                        break;
                    }
                }
                c.career = best;
                c.careerLevel = 0; // rank 9
                const jobName = CAREER_PATHS[best] ? CAREER_PATHS[best].name : best;
                this.yearEvents.push({ text: `🎓 你的${c.gender === '男' ? '儿子' : '女儿'}${c.name}年满16岁，决定投身【${jobName}】之道。`, type: 'neutral' });
            } else if (c.career) {
                // 职业发展：每年有小概率晋升
                if (Math.random() < 0.15) {
                    c.careerLevel = Math.min(8, (c.careerLevel || 0) + 1);
                }
            }

            // 孙辈繁衍 logic
            if (c.spouse && c.age <= 45 && Math.random() < 0.2) {
                if (!c.children) c.children = [];
                const grandChildGender = Math.random() > 0.5 ? '男' : '女';
                const grandChildName = char.name[0] + pick(grandChildGender === '男' ? MALE_NAMES : FEMALE_NAMES);
                c.children.push({ name: grandChildName, gender: grandChildGender, age: 0 });
                this.yearEvents.push({ text: `👶 喜讯！你的${c.gender === '男' ? '儿子' : '女儿'}${c.name}添了一个${grandChildGender === '男' ? '大胖孙子' : '孙女'}，取名${grandChildName}。`, type: 'good' });
            }

        });
        this.updateParents();
        // 11. 社交
        this.tickSocial();
        // 12. 随机新增健康问题
        this.tickNewConditions();
        // 13. 死亡检测
        if (this.checkDeath()) return 'dead';

        // 14. ★ 事件链处理
        this.tickEventChains();

        // 15. ★ 成就检查
        this.checkAchievements();

        if (this.onUpdate) this.onUpdate(this.yearEvents, this.pendingChoices);
        return 'living';
    }

    // === 5.9 财富危机与败家子 ===
    tickWealthHazards() {
        const char = this.character;
        if (char.money > 5000) {
            // Inflation: 2-5% decay
            const decayRate = rand(2, 5) / 100;
            const loss = Math.floor(char.money * decayRate);
            char.money -= loss;
            // Only notify if significant
            if (loss > 100) {
                this.yearEvents.push({ text: `💸 物价飞涨，你的钱袋子缩水了 ${loss} 两。`, type: 'bad' });
            }
        }

        // Bandits / Corruption
        if (char.money > 10000 && char.reputation < 60) {
            if (Math.random() < 0.15) {
                const eventType = Math.random() > 0.5 ? 'bandit' : 'corrupt';
                if (eventType === 'bandit') {
                    const lost = Math.floor(char.money * 0.15);
                    char.money -= lost;
                    this.yearEvents.push({ text: `🥷 你的巨额财富招来了强盗，家中失窃，损失 ${lost} 两！`, type: 'bad' });
                } else {
                    const lost = Math.floor(char.money * 0.1);
                    char.money -= lost;
                    this.yearEvents.push({ text: `📜 贪官污吏眼红你的家产，借口查税敲诈了你 ${lost} 两！`, type: 'bad' });
                    char.reputation -= 5;
                }
            }
        }
    }

    tickProdigalChildren() {
        const char = this.character;
        // 1. Chance to gain trait
        if (char.money > 2000) {
            char.children.forEach(c => {
                if (c.age >= 12 && c.age <= 18 && !c.trait && Math.random() < 0.1) {
                    c.trait = 'spendthrift';
                    this.yearEvents.push({ text: `⚠️ 你的子女 ${c.name} 见惯了富贵，养成了【挥霍】的恶习！`, type: 'bad' });
                }
            });
        }

        // 2. Trait effects
        char.children.forEach(c => {
            if (c.trait === 'spendthrift') {
                const drain = Math.floor(char.money * 0.03); // 3% per child
                if (drain > 0) {
                    char.money -= drain;
                    // Only notify sometimes to avoid spam, or aggregate?
                    // Let's notify for now
                    this.yearEvents.push({ text: `💸 败家子 ${c.name} 挥霍无度，花掉了家里 ${drain} 两银子！`, type: 'bad' });

                    // Parents unhappy
                    if (Math.random() < 0.3) char.happiness -= 5;
                }

                // Chance to remove trait via event/action logic (handled in UI actions mostly, but maybe random redemption?)
                if (Math.random() < 0.05) {
                    c.trait = null;
                    this.yearEvents.push({ text: `✨ 你的子女 ${c.name} 幡然悔悟，改掉了挥霍的毛病！`, type: 'good' });
                    char.happiness += 10;
                }
            }
        });
    }

    // === 事件链处理 ===
    tickEventChains() {
        const char = this.character;
        if (!char.activeEventChains) char.activeEventChains = [];

        // 1. 处理进行中的事件链
        // Filter out completed/failed chains
        char.activeEventChains = char.activeEventChains.filter(chain => {
            if (chain.nextYear > char.age) return true; // Not time yet

            const chainDef = EVENT_CHAINS[chain.id];
            if (!chainDef) return false; // Invalid chain

            const event = chainDef.events[chain.step];
            if (!event) return false; // End of chain

            // Check for failure/branching if defined
            if (event.failChance && Math.random() < event.failChance) {
                this.yearEvents.push({ text: event.failText, type: 'bad' });
                if (event.failEffects) {
                    for (let k in event.failEffects) char.modifyStat(k, event.failEffects[k]);
                }
                return false; // Chain ends on failure
            }

            // Success
            this.yearEvents.push({ text: event.text, type: event.type || 'neutral' });
            if (event.effects) {
                for (let k in event.effects) char.modifyStat(k, event.effects[k]);
            }

            // Setup next step
            chain.step++;
            if (chain.step < chainDef.events.length) {
                const nextEvent = chainDef.events[chain.step];
                const delay = nextEvent.nextDelay ? rand(nextEvent.nextDelay[0], nextEvent.nextDelay[1]) : 1;
                chain.nextYear = char.age + delay;
                return true; // Keep chain active
            } else {
                return false; // Chain completed
            }
        });

        // 2. 触发新的事件链
        for (let id in EVENT_CHAINS) {
            // Don't trigger if already active
            if (char.activeEventChains.some(c => c.id === id)) continue;

            const chainDef = EVENT_CHAINS[id];
            if (char.age >= chainDef.minAge && char.age <= chainDef.maxAge) {
                if (Math.random() < chainDef.chance) {
                    // Start this chain!
                    // Trigger first event immediately? Or delay? 
                    // Usually first event is immediate.
                    const firstEvent = chainDef.events[0];
                    this.yearEvents.push({ text: firstEvent.text, type: firstEvent.type || 'neutral' });
                    if (firstEvent.effects) {
                        for (let k in firstEvent.effects) char.modifyStat(k, firstEvent.effects[k]);
                    }

                    // Setup next step if exists
                    if (chainDef.events.length > 1) {
                        const nextEvent = chainDef.events[1];
                        const delay = nextEvent.nextDelay ? rand(nextEvent.nextDelay[0], nextEvent.nextDelay[1]) : 1;
                        char.activeEventChains.push({
                            id: id,
                            step: 1,
                            nextYear: char.age + delay
                        });
                    }
                }
            }
        }
    }

    tickCareerRisks() {
        const c = this.character;
        if (!c.career || c.careerLevel < 3) return; // Only for rank 4+ (index 3 is rank 6, logic: index 0=9品... index 8=1品. index >= 3 is 6品+. Let's say high level is index >= 5 i.e. 4品+)

        // Risk increases with level: index 5 (4品) -> 1%, index 8 (1品) -> 4%
        if (c.careerLevel >= 5) {
            const risk = (c.careerLevel - 4) * 0.015; // 1.5% - 6%
            if (Math.random() < risk) {
                const eventType = Math.random();
                if (eventType < 0.6) {
                    // Demotion
                    c.careerLevel = Math.max(0, c.careerLevel - 1);
                    const lvl = c.getCurrentLevel();
                    this.yearEvents.push({ text: `⚠️ 【仕途风波】朝堂之上风云突变，你受到牵连，惨遭降职！当前官阶：${lvl.name}。`, type: 'bad' });
                    c.modifyStat('happiness', -10);
                    c.modifyStat('reputation', -5);
                } else {
                    // Salary fine
                    const fine = c.careerLevel * 50;
                    c.money = Math.max(0, c.money - fine);
                    this.yearEvents.push({ text: `⚠️ 【仕途风波】因行事不慎被御史弹劾，罚俸${fine}两以示惩戒。`, type: 'bad' });
                    c.modifyStat('happiness', -5);
                }
            }
        }
    }

    // --- 衰老 ---
    applyAging() {
        const char = this.character;
        if (char.age > 40) char.modifyStat('health', -rand(1, 3));
        if (char.age > 60) { char.modifyStat('health', -rand(2, 5)); char.modifyStat('martial', -rand(1, 3)); }
        if (char.age > 80) char.modifyStat('health', -rand(3, 8));
    }

    // --- 健康状况 ---
    tickConditions() {
        const char = this.character;
        char.conditions.forEach(c => {
            char.modifyStat('health', -c.healthDrain);
        });
        // 移除已治愈的
        char.conditions = char.conditions.filter(c => !c.cured);
    }

    tickNewConditions() {
        const char = this.character;
        // 随机获得新健康问题
        let chance = 0.05;
        if (char.age > 40) chance = 0.1;
        if (char.age > 60) chance = 0.18;
        if (char.health < 40) chance += 0.1;

        if (Math.random() < chance) {
            const available = HEALTH_CONDITIONS.filter(hc =>
                !char.conditions.some(c => c.name === hc.name) &&
                (hc.severity <= 1 || char.age > 30) &&
                (hc.severity <= 2 || char.age > 50)
            );
            if (available.length > 0) {
                const condition = { ...pick(available), cured: false };
                char.conditions.push(condition);
                this.yearEvents.push({
                    text: `🤒 你患上了${condition.name}：${condition.desc}`,
                    type: 'bad'
                });
            }
        }
    }

    treatCondition(conditionIndex) {
        const char = this.character;
        const cond = char.conditions[conditionIndex];
        if (!cond) return { success: false, msg: '找不到该病症。' };
        if (char.money < cond.treatCost) return { success: false, msg: '钱不够看病。' };

        char.money -= cond.treatCost;
        if (cond.curable) {
            if (Math.random() < 0.75) {
                cond.cured = true;
                char.conditions = char.conditions.filter(c => !c.cured);
                return { success: true, msg: `${cond.name}治好了！` };
            } else {
                return { success: false, msg: `治疗没有效果，需要再试试。` };
            }
        } else {
            char.modifyStat('health', Math.floor(cond.healthDrain * 2));
            return { success: true, msg: `${cond.name}得到了缓解，但无法根治。` };
        }
    }

    useRemedy(remedyIndex) {
        const char = this.character;
        const remedy = HEALTH_REMEDIES[remedyIndex];
        if (!remedy) return null;
        if (remedy.freePerYear && this.taichiUsedThisYear) {
            return { success: false, msg: '太极拳法每年只能练一次。' };
        }
        if (char.money < remedy.cost) return { success: false, msg: '银两不足。' };
        char.money -= remedy.cost;
        char.modifyStat('health', remedy.healthGain);
        if (remedy.martialGain) char.modifyStat('martial', remedy.martialGain);
        if (remedy.happinessGain) char.modifyStat('happiness', remedy.happinessGain);
        if (remedy.intelligenceGain) char.modifyStat('intelligence', remedy.intelligenceGain);
        if (remedy.freePerYear) this.taichiUsedThisYear = true;
        return { success: true, msg: `${remedy.name}效果不错！健康+${remedy.healthGain}` };
    }

    // --- 职业 ---
    tickCareer() {
        const char = this.character;
        if (!char.career) return;
        const careerData = CAREER_PATHS[char.career];
        if (!careerData) return;

        char.careerYears++;
        const level = careerData.levels[char.careerLevel];
        if (!level) return;

        // 收入
        const income = rand(level.income[0], level.income[1]) + Math.floor(char.careerYears * 0.3);
        char.modifyStat('money', income);

        // XP
        char.careerXP += rand(5, 12);

        // 职业事件
        const careerEvents = careerData.events.filter(e => e.minRank <= (char.careerLevel + 1));
        if (careerEvents.length > 0 && Math.random() < 0.35) {
            const evt = pick(careerEvents);
            this.yearEvents.push(evt);
            this.applyEffects(evt.effects);
            if (evt.type === 'important') {
                char.lifeEvents.push({ age: char.age, text: evt.text });
            }
        }

        // 升级检测
        this.checkCareerLevelUp();
    }

    checkCareerLevelUp() {
        const char = this.character;
        const careerData = CAREER_PATHS[char.career];
        if (!careerData) return;

        const nextLevel = careerData.levels[char.careerLevel + 1];
        if (!nextLevel) return;

        // 检查条件
        if (nextLevel.reqYears && char.careerYears < nextLevel.reqYears) return;
        if (nextLevel.reqWealth && char.money < nextLevel.reqWealth) return;
        if (nextLevel.reqReputation && char.reputation < nextLevel.reqReputation) return;
        if (nextLevel.reqIntelligence && char.intelligence < nextLevel.reqIntelligence) return;
        if (nextLevel.reqMartial && char.martial < nextLevel.reqMartial) return;

        // ★ 科举考试触发 (Scholar only)
        // Levels 0..8. Promote TO 2 (rank 7), 5 (rank 4), 8 (rank 1) triggers exam
        // Indices: 1->2, 4->5, 7->8
        if (char.career === 'scholar' && [2, 5, 8].includes(char.careerLevel + 1)) {
            // 30% chance per year to get the exam opportunity if requirements met
            if (Math.random() < 0.3) {
                // Auto-resolve exam based on Intelligence + Random Luck
                // Base 30% + (Intel-60)*1.5%
                let passChance = 0.3 + (Math.max(0, char.intelligence - 60) * 0.015);
                if (char.reputation > 80) passChance += 0.1;

                // ★ Random Luck Factor (±10%)
                const luckFactor = (Math.random() - 0.5) * 0.2;
                passChance += luckFactor;

                const passed = Math.random() < passChance;

                if (passed) {
                    this.yearEvents.push({ text: '📜 适逢三年一度的科举大比，你凭借过人才学，在考场上笔走龙蛇...', type: 'important' });
                    this.handleExamResult(true);
                } else {
                    const failReason = luckFactor < -0.05 ? '时运不济' : '考题刁钻';
                    this.yearEvents.push({ text: `📜 适逢三年一度的科举大比，你虽尽力而为，奈何${failReason}...`, type: 'neutral' });
                    this.handleExamResult(false);
                }
            }
            return;
        }

        // ★ 动态升迁概率：基础15%，根据属性和等级浮动
        let promoChance = 0.15;
        // 声望加成
        if (char.reputation > 50) promoChance += 0.05;
        if (char.reputation > 75) promoChance += 0.05;
        // 才学/武力加成
        if (char.career === 'scholar' && char.intelligence > 70) promoChance += 0.05;
        if (char.career === 'soldier' && char.martial > 70) promoChance += 0.05;
        // 经验年限加成
        if (char.careerYears > 20) promoChance += 0.03;
        // 高等级惩罚：越高越难升
        promoChance -= char.careerLevel * 0.025;

        // ★ 随机波动扩大至 ±10% (was ±5%)
        promoChance += (Math.random() - 0.5) * 0.20;

        // ★ 幸运一击：2%概率直接晋升
        if (Math.random() < 0.02) promoChance = 1.0;

        promoChance = Math.max(0.02, Math.min(0.50, promoChance));

        if (Math.random() < promoChance) {
            this.promoteCareer();
        } else if (Math.random() < 0.15) {
            // 升迁失败反馈
            const failMsgs = [
                '📋 年终考核未达标，升迁希望落空。',
                '😔 有人走了后门，升迁名额被别人占了。',
                '📝 虽然表现不错，但还需历练。',
                '⏳ 升迁之路漫漫，还需再等时机。'
            ];
            this.yearEvents.push({ text: pick(failMsgs), type: 'neutral' });
            char.modifyStat('happiness', -rand(2, 5));
        }
    }

    promoteCareer() {
        const char = this.character;
        const careerData = CAREER_PATHS[char.career];
        if (!careerData || char.careerLevel >= careerData.levels.length - 1) return;

        char.careerLevel++;
        char.careerXP = 0;
        const newLevel = careerData.levels[char.careerLevel];
        const promMsgs = [
            `🎉 恭喜！你从${careerData.levels[char.careerLevel - 1].name}晋升为${newLevel.name}！`,
            `🎊 凭借出色表现，你被提拔为${newLevel.name}！`,
            `📈 上司赏识你的才干，升你为${newLevel.name}！`,
            `🌟 机缘巧合之下，你晋升为${newLevel.name}！`
        ];
        const msg = pick(promMsgs);
        this.yearEvents.push({ text: msg, type: 'important' });
        char.lifeEvents.push({ age: char.age, text: msg });
        char.modifyStat('reputation', rand(3, 8));
        char.modifyStat('happiness', rand(5, 12));
    }

    handleExamResult(success) {
        if (success) {
            this.yearEvents.push({ text: '🎉 金榜题名！你在科举中表现优异，获得晋升资格。', type: 'good' });
            this.promoteCareer();
        } else {
            this.yearEvents.push({ text: '❌ 名落孙山... 此次科举未中，需再苦读三年。', type: 'bad' });
            this.character.modifyStat('happiness', -10);
            this.character.modifyStat('reputation', -2);
        }
    }

    resignCareer() {
        const char = this.character;
        if (!char.career) return { success: false, msg: '你本就是布衣百姓。' };

        const careerName = CAREER_PATHS[char.career].name;
        char.career = null;
        char.careerLevel = 0;
        char.careerYears = 0;
        char.careerXP = 0;

        const msg = `你辞去了${careerName}一职，归隐田园，无官一身轻。`;
        this.yearEvents.push({ text: msg, type: 'neutral' });
        char.lifeEvents.push({ age: char.age, text: msg });

        return { success: true, msg: '辞职成功。' };
    }

    demoteCareer(levels) {
        const char = this.character;
        if (!char.career) return;
        const oldLevel = char.careerLevel;
        char.careerLevel = Math.max(0, char.careerLevel - levels);
        if (char.careerLevel < oldLevel) {
            const careerData = CAREER_PATHS[char.career];
            const newLevel = careerData.levels[char.careerLevel];
            const msg = `📉 你被降职为${newLevel.name}！`;
            this.yearEvents.push({ text: msg, type: 'bad' });
            char.lifeEvents.push({ age: char.age, text: msg });
        }
    }

    tickCareerChoiceEvents() {
        const char = this.character;
        if (!char.career || Math.random() > 0.15) return;
        const pool = CAREER_CHOICE_EVENTS[char.career];
        if (!pool || pool.length === 0) return;
        const eligible = pool.filter(e => !e.minRank || (char.careerLevel + 1) >= e.minRank);
        if (eligible.length === 0) return;
        // Don't override existing pending choices
        if (this.pendingChoices) return;
        this.pendingChoices = pick(eligible);
    }

    getAvailableCareers() {
        const char = this.character;
        const bgName = char.background?.name;
        // Secure access
        const access = (bgName && BACKGROUND_CAREER_ACCESS[bgName]) ? BACKGROUND_CAREER_ACCESS[bgName] : null;

        return Object.entries(CAREER_PATHS).filter(([id, c]) => {
            const req = c.requirement;
            if (req.intelligence && char.intelligence < req.intelligence) return false;
            if (req.martial && char.martial < req.martial) return false;
            if (req.reputation && char.reputation < req.reputation) return false;
            // Restore restriction check
            if (access && access.restricted && access.restricted.includes(id)) return false;
            return true;
        }).map(([id, c]) => {
            // Restore recommendation check
            const isRecommended = access && access.preferred && access.preferred.includes(id);
            return {
                id,
                ...c,
                recommended: isRecommended,
                name: isRecommended ? c.name + ' ★推荐' : c.name
            };
        });
    }

    chooseCareer(careerId) {
        const char = this.character;
        const careerData = CAREER_PATHS[careerId];
        if (!careerData) return;
        char.career = careerId;
        char.careerLevel = 0;
        char.careerYears = 0;
        char.careerXP = 0;
        const msg = `你选择成为一名${careerData.name}${careerData.emoji}，开始了${careerData.levels[0].name}的生涯。`;
        this.yearEvents.push({ text: msg, type: 'important' });
        char.lifeEvents.push({ age: char.age, text: msg });
        if (this.onUpdate) this.onUpdate(this.yearEvents, null);
    }

    // --- 资产 ---
    tickProperties() {
        const char = this.character;
        let propIncome = char.getPropertyIncome();

        // 经济波动影响
        if (this.economyState === 'boom') propIncome = Math.round(propIncome * 1.3);
        else if (this.economyState === 'bust') propIncome = Math.round(propIncome * 0.7);

        if (propIncome > 0) {
            char.modifyStat('money', propIncome);
        }

        // 极低概率灾害 (火灾/水灾) - Phase 4
        if (char.properties.length > 0 && Math.random() < 0.02) {
            const idx = rand(0, char.properties.length - 1);
            const prop = char.properties[idx];
            const loss = Math.floor(prop.value * 0.5);
            if (Math.random() > 0.5) {
                this.yearEvents.push({ text: `🔥 天干物燥，你的${prop.name}不慎走水，损失修缮费${loss}两。`, type: 'bad' });
            } else {
                this.yearEvents.push({ text: `🌊 连日暴雨，你的${prop.name}被淹，修缮花费${loss}两。`, type: 'bad' });
            }
            char.money -= loss;
        }
    }

    buyProperty(propTypeIndex) {
        const char = this.character;
        const propType = PROPERTY_TYPES[propTypeIndex];
        if (!propType) return { success: false, msg: '无效的资产。' };
        if (char.money < propType.value) return { success: false, msg: '银两不足。' };
        char.money -= propType.value;
        // level 1 default
        char.properties.push({ ...propType, level: 1 });
        return { success: true, msg: `成功购入${propType.name}！` };
    }

    sellProperty(propIndex) {
        const char = this.character;
        const prop = char.properties[propIndex];
        if (!prop) return { success: false, msg: '无效操作。' };
        char.money += sellPrice;
        char.properties.splice(propIndex, 1);
        return { success: true, msg: `变卖${prop.name}，得银${sellPrice}两。` };
    }

    // Phase 4: 经济系统 tick
    tickEconomy() {
        if (this.economyDuration > 0) {
            this.economyDuration--;
        } else {
            // Change state
            const roll = Math.random();
            if (roll < 0.2) this.economyState = 'boom';
            else if (roll < 0.4) this.economyState = 'bust';
            else this.economyState = 'normal';
            this.economyDuration = rand(2, 5);

            if (this.economyState === 'boom') this.yearEvents.push({ text: '📈 盛世繁华，百业兴旺，物价上涨，生意兴隆！', type: 'good' });
            else if (this.economyState === 'bust') this.yearEvents.push({ text: '📉 灾荒之年，百业凋敝，物价下跌，生意难做。', type: 'bad' });
        }
    }

    // Phase 4: 贷款系统 tick
    tickLoans() {
        const char = this.character;
        if (!char.loans || char.loans.length === 0) return;

        let totalInterest = 0;
        char.loans.forEach(loan => {
            const interest = Math.floor(loan.amount * loan.interestRate);
            loan.amount += interest; // Compound or simple? Let's add to principal for simplicity or just track owed
            totalInterest += interest;
        });

        // Remove paid off? No, user pays manually. 
        // Forced repayment if too overdue?
        // Let's just warn for now.
        if (totalInterest > 0) {
            // this.yearEvents.push({ text: `💸 钱庄利息滚雪球，债务增加了${totalInterest}两。`, type: 'bad' });
        }
    }

    borrowMoney(amount) {
        const char = this.character;
        // Limit based on assets
        const maxLoan = Math.max(100, char.getTotalAssetValue() * 0.5);
        const currentDebt = char.loans.reduce((sum, l) => sum + l.amount, 0);

        if (currentDebt + amount > maxLoan) return { success: false, msg: '钱庄掌柜以此人信用不足为由拒绝了。' };

        // Interest rate depends on economy
        let rate = 0.1; // 10%
        if (this.economyState === 'boom') rate = 0.08;
        if (this.economyState === 'bust') rate = 0.15;

        char.loans.push({
            amount: amount,
            interestRate: rate,
            yearBorrowed: char.age
        });
        char.money += amount;
        return { success: true, msg: `从钱庄借入${amount}两白银，年利${Math.round(rate * 100)}%。` };
    }

    repayLoan(index) {
        const char = this.character;
        const loan = char.loans[index];
        if (!loan) return { success: false, msg: '无效债务。' };

        if (char.money < loan.amount) return { success: false, msg: '银两不足以还清本息。' };

        char.money -= loan.amount;
        char.loans.splice(index, 1);
        return { success: true, msg: `连本带利还清了债务，无债一身轻！` };
    }

    // === 商业帝国 (Phase 11) ===
    buyBusiness(businessId) {
        const char = this.character;
        const bizData = BUSINESS_TYPES.find(b => b.id === businessId);
        if (!bizData) return { success: false, msg: '未知产业' };

        if (char.money < bizData.cost) return { success: false, msg: '本钱不足，无法盘下此店。' };

        char.money -= bizData.cost;
        char.businesses.push({
            id: bizData.id,
            name: bizData.name,
            level: 1,
            yearAcquired: char.age
        });

        return { success: true, msg: `你出资盘下了【${bizData.name}】，准备大展宏图！` };
    }

    tickBusiness() {
        if (!this.character.businesses || this.character.businesses.length === 0) return;

        const char = this.character;
        let totalProfit = 0;
        let report = [];

        this.character.businesses.forEach(biz => {
            const data = BUSINESS_TYPES.find(b => b.id === biz.id);
            if (!data) return;

            // Base calculation
            let profit = data.baseIncome;

            // Economy effect
            let ecoMult = 1.0;
            if (this.economyState === 'boom') ecoMult = 1.5;
            if (this.economyState === 'bust') ecoMult = 0.6;

            // Volatility (Random fluctuation)
            const fluctuation = 1 + (Math.random() * 2 - 1) * data.volatility;

            profit = Math.round(profit * ecoMult * fluctuation);

            // Risk event (Total loss or negative)
            if (Math.random() < data.risk) {
                // Bad event
                const severity = Math.random();
                if (severity < 0.2) {
                    // Disaster: lose money (operating cost exceeded revenue or theft)
                    profit = -Math.round(data.baseIncome * 0.5);
                    report.push(`${data.emoji}${biz.name}遭遇意外，亏损${-profit}两`);
                } else {
                    // Just poor business
                    profit = Math.round(profit * 0.2); // Very low income
                    report.push(`${data.emoji}${biz.name}生意惨淡`);
                }
            } else {
                if (profit > data.baseIncome * 1.5) report.push(`${data.emoji}${biz.name}生意火爆！`);
            }

            totalProfit += profit;
        });

        if (totalProfit !== 0) {
            char.money += totalProfit;
            const incomeText = totalProfit > 0 ? `盈利 ${totalProfit} 两` : `亏损 ${-totalProfit} 两`;
            const type = totalProfit > 0 ? 'good' : 'bad';
            this.yearEvents.push({
                text: `💰 旗下产业${incomeText}。（${report.join('，') || '经营正常'}）`,
                type: type
            });
        }
    }


    // --- 通用事件 ---
    tickEvents() {
        const char = this.character;
        let pool;
        if (char.age <= 3) pool = EVENTS.baby;
        else if (char.age <= 6) pool = EVENTS.child_early;
        else if (char.age <= 14) pool = EVENTS.child_late;
        else if (char.age <= 20) pool = EVENTS.youth;
        else if (char.age <= 40) pool = EVENTS.adult;
        else if (char.age <= 60) pool = EVENTS.middle;
        else pool = EVENTS.old;

        const count = Math.random() < 0.3 ? 2 : 1;
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        for (let i = 0; i < Math.min(count, shuffled.length); i++) {
            const evt = shuffled[i];
            this.yearEvents.push(evt);
            this.applyEffects(evt.effects);
        }
    }

    // ★ 出身专属事件 — 根据家庭背景触发不同事件
    tickBackgroundEvents() {
        const char = this.character;
        const bgName = char.background?.name;
        if (!bgName || !BACKGROUND_EVENTS[bgName]) return;

        const bgEvents = BACKGROUND_EVENTS[bgName];
        let pool;
        if (char.age <= 14) pool = bgEvents.child;
        else if (char.age <= 25) pool = bgEvents.youth;
        else if (char.age <= 50) pool = bgEvents.adult;
        else pool = bgEvents.middle;

        if (!pool || pool.length === 0) return;

        // 25% chance to trigger a background-specific event
        if (Math.random() < 0.25) {
            const evt = pick(pool);
            this.yearEvents.push(evt);
            this.applyEffects(evt.effects);
            if (evt.type === 'important') {
                char.lifeEvents.push({ age: char.age, text: evt.text });
            }
        }
    }

    // ★ 花钱事件 — 各种日常开销
    tickSpendingEvents() {
        const char = this.character;
        if (char.age < 15) return; // 小孩不会花钱

        // 每年有1-3个花钱事件
        const numEvents = Math.random() < 0.3 ? 2 : (Math.random() < 0.5 ? 1 : 0);
        if (numEvents === 0) return;

        const categories = Object.keys(SPENDING_EVENTS);
        for (let i = 0; i < numEvents; i++) {
            const catName = pick(categories);
            const catEvents = SPENDING_EVENTS[catName];
            const eligible = catEvents.filter(e => {
                if (!e.req) return true;
                if (e.req.minChildren && char.children.length < e.req.minChildren) return false;
                if (e.req.parentAlive && !char.parents.father.alive && !char.parents.mother.alive) return false;
                if (e.req.hasSpouse && char.spouses.length === 0) return false;
                return true;
            });
            if (eligible.length === 0) continue;

            const evt = pick(eligible);
            const cost = rand(evt.baseCost[0], evt.baseCost[1]);

            // 富裕家庭花费更多
            const wealthMultiplier = char.money > 500 ? 1.5 : (char.money > 200 ? 1.2 : 1.0);
            const finalCost = Math.round(cost * wealthMultiplier);

            // 只有买得起才会买（灭火等灾害除外）
            if (catName !== 'disaster' && char.money < finalCost) continue;

            char.money -= finalCost;
            const text = evt.text.replace('{cost}', finalCost);
            const evtType = catName === 'disaster' ? 'bad' : (catName === 'charity' ? 'good' : 'neutral');
            this.yearEvents.push({ text, type: evtType });

            // 应用额外效果
            if (evt.bonus) {
                this.applyEffects(evt.bonus);
            }
        }
    }

    // ★ 真实生育率曲线
    _getRealisticFertility(char, spouse) {
        // 基础生育率随年龄变化（模拟真实曲线）
        let baseFert;
        const motherAge = spouse.age || char.age;
        if (motherAge < 18) baseFert = 0.05; // 未成年很低
        else if (motherAge <= 22) baseFert = 0.25; // 高峰前期
        else if (motherAge <= 28) baseFert = 0.30; // 高峰期
        else if (motherAge <= 32) baseFert = 0.22; // 开始下降
        else if (motherAge <= 36) baseFert = 0.15; // 明显下降
        else if (motherAge <= 40) baseFert = 0.08; // 难以受孕
        else if (motherAge <= 45) baseFert = 0.03; // 极难
        else baseFert = 0.005; // 几乎不可能

        // 健康影响
        if (char.health < 30) baseFert *= 0.3;
        else if (char.health < 50) baseFert *= 0.6;
        else if (char.health > 80) baseFert *= 1.1;

        // 已有子女数量影响（多子女后生育意愿降低）
        const childCount = char.children.length;
        if (childCount >= 6) baseFert *= 0.2;
        else if (childCount >= 4) baseFert *= 0.4;
        else if (childCount >= 2) baseFert *= 0.7;

        // 贫困家庭能力有限
        if (char.money < 0) baseFert *= 0.5;

        return Math.max(0.005, baseFert);
    }

    tickChoiceEvents() {
        const char = this.character;
        if (Math.random() > 0.2) return;
        let pool;
        if (char.age >= 15 && char.age <= 20) pool = CHOICE_EVENTS.youth;
        else if (char.age >= 21 && char.age <= 40) pool = CHOICE_EVENTS.adult;
        else if (char.age >= 41) pool = CHOICE_EVENTS.middle;
        else return;
        if (!pool || pool.length === 0) return;
        this.pendingChoices = pick(pool);
    }

    makeChoice(choiceIndex) {
        if (!this.pendingChoices) return;
        const choice = this.pendingChoices.choices[choiceIndex];
        if (!choice) return;

        // ★ 为选择效果增加随机浮动（±30%）
        const randomizedEffects = this._randomizeEffects(choice.effects);
        this.applyEffects(randomizedEffects);

        if (choice.risk) {
            // 风险概率也增加随机波动 ±10%
            const adjustedChance = Math.max(0.05, Math.min(0.95, choice.risk.chance + (Math.random() - 0.5) * 0.2));
            const succeeded = Math.random() < adjustedChance;
            if (succeeded && choice.risk.success) {
                const randomizedSuccess = this._randomizeEffects(choice.risk.success);
                this.applyEffects(randomizedSuccess);
                const successMsgs = ['✅ 事情进展出乎意料的顺利！', '✅ 天佑英才，大获成功！', '✅ 事情办得很顺畅！', '✅ 结果比预想的还好！'];
                this.yearEvents.push({ text: pick(successMsgs), type: 'good' });
            } else if (!succeeded && choice.risk.fail) {
                const randomizedFail = this._randomizeEffects(choice.risk.fail);
                this.applyEffects(randomizedFail);
                const failMsg = choice.risk.failText || '❌ 事与愿违...';
                this.yearEvents.push({ text: failMsg, type: 'bad' });
                this.character.lifeEvents.push({ age: this.character.age, text: failMsg });
                if (choice.risk.fail.career_demote) {
                    this.demoteCareer(choice.risk.fail.career_demote);
                }
            }
        } else {
            // ★ 即使没有risk，也有小概率产生意外结果
            if (Math.random() < 0.12) {
                // 意外惊喜
                const bonusMsgs = [
                    { text: '🎁 意外之喜！此事还带来了额外的好处！', effects: { happiness: rand(3, 8), reputation: rand(2, 5) } },
                    { text: '🍀 运气不错，事情的发展超出了预期！', effects: { wealth: rand(5, 20) } },
                    { text: '✨ 此事传开后，你的名声更响了！', effects: { reputation: rand(3, 8) } },
                ];
                const bonus = pick(bonusMsgs);
                this.yearEvents.push({ text: bonus.text, type: 'good' });
                this.applyEffects(bonus.effects);
            } else if (Math.random() < 0.08) {
                // 意外厄运
                const penaltyMsgs = [
                    { text: '😰 事情虽然办了，但引来了一些麻烦...', effects: { happiness: -rand(3, 6) } },
                    { text: '💸 此事最终花费比预想的多...', effects: { wealth: -rand(5, 15) } },
                    { text: '😟 有人对此事有所不满，暗中使绊子。', effects: { reputation: -rand(2, 5) } },
                ];
                const penalty = pick(penaltyMsgs);
                this.yearEvents.push({ text: penalty.text, type: 'bad' });
                this.applyEffects(penalty.effects);
            }
        }
        this.pendingChoices = null;
        if (this.onUpdate) this.onUpdate(this.yearEvents, null);
    }

    // ★ 随机化效果值（±30%浮动）
    _randomizeEffects(effects) {
        if (!effects) return effects;
        const result = {};
        for (const [key, val] of Object.entries(effects)) {
            if (typeof val === 'number' && key !== 'career_demote') {
                const variation = 1 + (Math.random() - 0.5) * 0.6; // 0.7 ~ 1.3
                result[key] = Math.round(val * variation);
            } else {
                result[key] = val;
            }
        }
        return result;
    }

    applyEffects(effects) {
        if (!effects) return;
        Object.entries(effects).forEach(([key, val]) => {
            if (key === 'wealth') this.character.modifyStat('money', val);
            else this.character.modifyStat(key, val);
        });
    }

    // --- 社交 ---
    // ★ 子女培养
    trainChild(childIndex, methodId) {
        const char = this.character;
        const child = char.children[childIndex];
        if (!child) return { success: false, msg: '找不到该子女' };

        const method = CHILD_TRAINING_METHODS.find(m => m.id === methodId);
        if (!method) return { success: false, msg: '无效的培养方式' };

        if (char.money < method.cost) return { success: false, msg: '银两不足' };

        // Limit: Each child can only be trained once per year? 
        // Or unlimited as long as you have money? 
        // Let's add a flag to child to limit to once per year to avoid spamming
        if (child._trainedThisYear) return { success: false, msg: '该子女今年已接受过培养，贪多嚼不烂。' };

        char.money -= method.cost;
        child._trainedThisYear = true;

        let msg = `你安排${child.name}${method.name}。`;

        // Apply effects
        for (let key in method.effects) {
            if (key === 'stress') continue; // stress not implemented yet
            const val = method.effects[key];
            if (Array.isArray(val)) {
                const finalVal = rand(val[0], val[1]);
                child[key] = (child[key] || 0) + finalVal;
                msg += `${translateStat(key)}+${finalVal} `;
            } else {
                child[key] = (child[key] || 0) + val;
                msg += `${translateStat(key)}+${val} `;
            }
        }

        this.yearEvents.push({ text: `📚 ${msg}`, type: 'neutral' });
        return { success: true, msg: '培养完成！' };
    }

    tickSocial() {
        const char = this.character;
        // 随机结交新关系
        if (char.age >= 10 && Math.random() < 0.08 && char.relationships.length < 10) {
            const relType = pick(RELATIONSHIP_TYPES);
            const relGender = Math.random() > 0.5 ? '男' : '女';
            const rel = {
                name: generateName(relGender),
                type: relType.type,
                emoji: relType.emoji,
                desc: relType.desc,
                alive: true,
                intimacy: rand(30, 60) // Initial intimacy
            };
            char.relationships.push(rel);
            this.yearEvents.push({
                text: `你结识了${rel.name}（${rel.type}）。`,
                type: 'good'
            });
            char.modifyStat('happiness', relType.happinessBonus || 0);
        }
        // 社交关系随机事件
        char.relationships.forEach(rel => {
            if (!rel.alive) return;

            // Intimacy decay slightly
            if (Math.random() < 0.3) rel.intimacy = Math.max(0, rel.intimacy - 1);

            // Death check
            if (Math.random() < 0.02) {
                rel.alive = false;
                this.yearEvents.push({ text: `你的${rel.type}${rel.name}去世了。`, type: 'bad' });
                char.modifyStat('happiness', -5);
            }

            // Friend interaction events (High intimacy)
            if (rel.alive && rel.intimacy > 80 && Math.random() < 0.1) {
                const gifts = [
                    { text: '赠送了你一些土特产', val: 5 },
                    { text: '向人称赞你的美名', rep: 2 },
                    { text: '邀请你去饮酒作乐', happy: 3 }
                ];
                const gift = pick(gifts);
                this.yearEvents.push({ text: `你的朋友${rel.name}${gift.text}。`, type: 'good' });
                if (gift.val) char.money += gift.val; // Don't use modifyStat for money directly usually? modifyStat uses keys.
                // modifyStat('money'...) works.
                if (gift.rep) char.modifyStat('reputation', gift.rep);
                if (gift.happy) char.modifyStat('happiness', gift.happy);
            }
        });
    }

    interactSocial(index, type) {
        const char = this.character;
        if (index === -1 && type === 'banquet') {
            // Banquet logic
            const cost = 200;
            if (char.money < cost) return { success: false, msg: '银两不足以设宴。' };
            char.money -= cost;
            let count = 0;
            char.relationships.forEach(r => {
                if (r.alive) {
                    r.intimacy = Math.min(100, r.intimacy + rand(5, 10));
                    count++;
                }
            });
            char.modifyStat('reputation', 2);
            char.modifyStat('happiness', 5);
            return { success: true, msg: `你大摆宴席，邀请了${count}位好友，宾主尽欢！` };
        }

        const rel = char.relationships[index];
        if (!rel || !rel.alive) return { success: false, msg: '无效对象。' };

        if (type === 'visit') {
            const cost = 10;
            if (char.money < cost) return { success: false, msg: '囊中羞涩，不好意思空手上门。' };
            char.money -= cost;
            rel.intimacy = Math.min(100, rel.intimacy + rand(3, 6));
            char.modifyStat('happiness', 2);
            return { success: true, msg: `你拜访了${rel.name}，两人相谈甚欢。` };
        } else if (type === 'gift') {
            const cost = 50;
            if (char.money < cost) return { success: false, msg: '银两不足。' };
            char.money -= cost;
            rel.intimacy = Math.min(100, rel.intimacy + rand(15, 25));
            char.modifyStat('happiness', 3);
            return { success: true, msg: `你送给${rel.name}一份厚礼，对方非常高兴！` };
        }
        return { success: false, msg: '未知操作' };
    }

    // --- 婚姻 ---
    triggerMarriage() {
        if (this.onMarriage) this.onMarriage();
    }

    // ★ 纳妾事件
    triggerConcubine() {
        if (this.onMarriage) this.onMarriage('concubine');
    }

    generateMarriageCandidates() {
        const char = this.character;
        const sg = char.gender === '男' ? '女' : '男';
        // Filter by gender-appropriate backgrounds
        const bgPool = MARRIAGE_BACKGROUNDS.filter(b => {
            if (sg === '女' && ['才子佳人', '武林俊杰', '富家公子'].includes(b.bg)) return false;
            if (sg === '男' && !['才子佳人', '武林俊杰', '富家公子'].includes(b.bg)) return false;
            return true;
        });
        // If pool is empty due to filter, use all
        const pool = bgPool.length > 0 ? bgPool : MARRIAGE_BACKGROUNDS;
        const candidates = [];
        const used = new Set();
        const count = Math.min(4, pool.length);
        while (candidates.length < count) {
            const mbg = pick(pool);
            if (used.has(mbg.bg)) continue;
            used.add(mbg.bg);
            const trait = pick(SPOUSE_TRAITS);
            // Calculate success rate
            let successRate = mbg.successBase;
            if (char.charisma >= mbg.charismaReq) successRate += 0.1;
            if (char.reputation > 30) successRate += 0.05;
            if (char.money > 200) successRate += 0.05;
            successRate = Math.min(0.95, Math.max(0.15, successRate));
            candidates.push({
                name: generateName(sg), gender: sg,
                bg: mbg.bg, bgDesc: mbg.desc,
                trait: trait.trait, effect: { ...trait.effect, ...mbg.effects },
                age: char.age + rand(-3, 2),
                successRate: successRate,
                charismaReq: mbg.charismaReq,
            });
        }
        return candidates;
    }

    courtMarriage(candidate) {
        const char = this.character;
        const success = Math.random() < candidate.successRate;
        if (success) {
            const newSpouse = { ...candidate, alive: true, age: candidate.age || char.age };
            char.spouse = newSpouse; // Keep legacy support
            char.spouses.push(newSpouse); // Add to array
            this.applyEffects(candidate.effect);
            const pronoun = candidate.gender === '女' ? '她' : '他';
            const msg = `🎊 你与${candidate.name}（${candidate.bg}）喜结连理！${pronoun}${candidate.trait}。`;
            this.yearEvents.push({ text: msg, type: 'important' });
            char.lifeEvents.push({ age: char.age, text: msg });
            if (this.onUpdate) this.onUpdate(this.yearEvents, null);
            return { success: true, msg: `🎉 恭喜！${candidate.name}接受了你的求亲！` };
        } else {
            char.modifyStat('happiness', -5);
            this.yearEvents.push({ text: `💔 你向${candidate.name}（${candidate.bg}）求亲被拒了...`, type: 'bad' });
            if (this.onUpdate) this.onUpdate(this.yearEvents, null);
            return { success: false, msg: `😢 ${candidate.name}婉拒了你的好意...` };
        }
    }

    declineMarriage() {
        this.marriageAge = this.character.age + rand(2, 5);
        this.yearEvents.push({ text: '你决定暂不考虑婚事。', type: 'neutral' });
    }

    haveChild(mother) {
        const char = this.character;
        const cg = Math.random() > 0.5 ? '男' : '女';
        const cn = char.name[0] + pick(cg === '男' ? MALE_NAMES : FEMALE_NAMES);
        const child = { name: cn, gender: cg, age: 0, alive: true };
        char.children.push(child);
        const motherName = mother ? mother.name : (char.spouse ? char.spouse.name : '配偶');
        let msg = '';
        if (char.gender === '女') {
            msg = `🎒 十月怀胎，你生下了一个${cg === '男' ? '儿子' : '女儿'}！取名${cn}。`;
        } else {
            msg = `🎒 ${motherName}为你生下了一个${cg === '男' ? '儿子' : '女儿'}！取名${cn}。`;
        }
        this.yearEvents.push({ text: msg, type: 'good' });
        char.lifeEvents.push({ age: char.age, text: msg });
        char.modifyStat('happiness', 10);
    }

    // ★ 为子女生成相亲对象
    generateSpouseCandidates(childIndex) {
        const child = this.character.children[childIndex];
        if (!child) return [];

        const sg = child.gender === '男' ? '女' : '男';
        // Filter backgrounds
        const bgPool = MARRIAGE_BACKGROUNDS.filter(b => {
            if (sg === '女' && ['才子佳人', '武林俊杰', '富家公子'].includes(b.bg)) return false;
            if (sg === '男' && !['才子佳人', '武林俊杰', '富家公子'].includes(b.bg)) return false;
            return true;
        });
        const pool = bgPool.length > 0 ? bgPool : MARRIAGE_BACKGROUNDS;

        const candidates = [];
        const count = 3;
        for (let i = 0; i < count; i++) {
            const mbg = pick(pool);
            const trait = pick(SPOUSE_TRAITS);
            candidates.push({
                name: generateName(sg), gender: sg,
                bg: mbg.bg, bgDesc: mbg.desc,
                trait: trait, // Object with trait and effect
                dowry: rand(20, 100), // Random dowry/gift
                age: child.age + rand(-3, 3),
            });
        }
        return candidates;
    }

    // ★ 手动生娃 — 每位伴侣每年可尝试一次
    tryHaveChild(spouseIndex) {
        const char = this.character;
        const sp = char.spouses[spouseIndex];
        if (!sp || !sp.alive) return { success: false, msg: '❌ 该伴侣不在了。' };
        if (char.age < 16 || char.age > 50) return { success: false, msg: '❌ 年龄不适合生育。' };
        if (sp._birthTriedThisYear) return { success: false, msg: '❌ 今年已经与该伴侣尝试过了。' };

        sp._birthTriedThisYear = true;

        // 计算生育成功率
        const fertChance = this._getRealisticFertility(char, sp);
        const roll = Math.random();

        if (roll >= fertChance) {
            // 未能受孕
            const failSubject = char.gender === '女' ? '你' : sp.name;
            const failMsgs = [
                `😔 与${sp.name}努力了，但未能如愿。`,
                `🍃 ${failSubject}未能怀上，来年再试吧。`,
                `💭 天意如此，与${sp.name}暂未有孕。`,
            ];
            return { success: false, msg: failMsgs[Math.floor(Math.random() * failMsgs.length)] + ` (成功率:${Math.round(fertChance * 100)}%)` };
        }

        // 受孕成功，但有流产风险
        const motherAge = sp.age || char.age;
        const miscarriageChance = motherAge > 38 ? 0.20 : (motherAge > 35 ? 0.15 : (motherAge > 30 ? 0.08 : 0.03));
        if (Math.random() < miscarriageChance) {
            char.modifyStat('happiness', -8);
            char.modifyStat('health', -3);
            return { success: false, msg: `😢 ${sp.name}不幸小产，令人心痛。` };
        }

        // 成功生子！
        this.haveChild(sp);
        return { success: true, msg: `🎉 恭喜！${sp.name}为你喜添贵子！` };
    }

    updateParents() {
        const char = this.character;
        if (char.parents.father.alive) {
            const fa = char.age + 25;
            if (fa > 60 && Math.random() < (fa - 55) * 0.02) {
                char.parents.father.alive = false;
                this.yearEvents.push({ text: '💔 父亲去世了。', type: 'bad' });
                char.lifeEvents.push({ age: char.age, text: '父亲去世' });
                char.modifyStat('happiness', -15);
            }
        }
        if (char.parents.mother.alive) {
            const ma = char.age + 22;
            if (ma > 60 && Math.random() < (ma - 55) * 0.018) {
                char.parents.mother.alive = false;
                this.yearEvents.push({ text: '💔 母亲去世了。', type: 'bad' });
                char.lifeEvents.push({ age: char.age, text: '母亲去世' });
                char.modifyStat('happiness', -15);
            }
        }
        // ★ 遍历所有妻妾进行衰老/死亡判定
        char.spouses.forEach(sp => {
            if (!sp.alive) return;
            sp.age++;
            if (sp.age > 65 && Math.random() < (sp.age - 60) * 0.015) {
                sp.alive = false;
                this.yearEvents.push({ text: `💔 ${sp.name}去世了。`, type: 'bad' });
                char.lifeEvents.push({ age: char.age, text: `${sp.name}去世` });
                char.modifyStat('happiness', -15);
                char.modifyStat('health', -3);
            }
        });
    }

    // ★ 家族年度消耗
    tickFamilyExpense() {
        const char = this.character;
        // 20岁之前不需要承担家庭开销
        if (char.age < 20) {
            this.lastFamilyExpense = 0;
            return;
        }

        let totalExpense = 0;
        let details = [];

        // 妻妾消耗
        const aliveSpouses = char.spouses.filter(s => s.alive);
        if (aliveSpouses.length > 0) {
            const spouseExp = aliveSpouses.length * rand(5, 15);
            totalExpense += spouseExp;
            details.push(`妻妾${aliveSpouses.length}人`);
        }

        // 子女消耗
        const aliveChildren = char.children.filter(c => c.alive);
        if (aliveChildren.length > 0) {
            const childExp = aliveChildren.length * rand(3, 8);
            totalExpense += childExp;
            details.push(`子女${aliveChildren.length}人`);
        }

        // 孙辈消耗
        let grandCount = 0;
        char.children.forEach(c => {
            if (c.children) grandCount += c.children.length;
        });
        if (grandCount > 0) {
            const grandExp = grandCount * rand(2, 5);
            totalExpense += grandExp;
            details.push(`孙辈${grandCount}人`);
        }

        // 父母赡养
        let parentCount = 0;
        if (char.parents.father.alive) parentCount++;
        if (char.parents.mother.alive) parentCount++;
        if (parentCount > 0) {
            const parentExp = parentCount * rand(3, 5);
            totalExpense += parentExp;
        }

        if (totalExpense > 0) {
            char.money -= totalExpense;
            const familySize = char.getFamilySize();
            if (familySize > 5) {
                this.yearEvents.push({ text: `👨‍👩‍👧‍👦 家族${familySize}口人，年度开销${totalExpense}两（${details.join('、')}）。`, type: 'neutral' });
            }

            // 入不敷出的后果
            if (char.money < 0) {
                char.modifyStat('happiness', -rand(5, 10));
                const penaltyMsgs = [
                    '😰 家中入不敷出，日子过得紧巴巴的。',
                    '💸 家大业大，开销也大，银子不够花了...',
                    '😟 妻妾儿女众多，家用拮据，愁眉不展。',
                ];
                this.yearEvents.push({ text: pick(penaltyMsgs), type: 'bad' });

                // 严重亏损时触发家庭矛盾
                if (char.money < -100) {
                    char.modifyStat('happiness', -rand(5, 10));
                    this.yearEvents.push({ text: '⚠️ 家中断粮，妻妾怨声载道，子女也受了委屈。', type: 'bad' });
                }
            }
        }

        // 记录年度消耗用于UI显示
        this.lastFamilyExpense = totalExpense;
    }

    // --- 死亡 ---
    checkDeath() {
        const char = this.character;
        if (char.health <= 0) {
            char.alive = false;
            char.deathCause = pick(DEATH_CAUSES.illness);
            this.state = 'dead';
            if (this.onDeath) this.onDeath(char);
            return true;
        }
        let dc = 0;
        if (char.age <= 5) dc = 0.02;
        else if (char.age <= 15) dc = 0.005;
        else if (char.age <= 30) dc = 0.008;
        else if (char.age <= 50) dc = 0.015;
        else if (char.age <= 60) dc = 0.03;
        else if (char.age <= 70) dc = 0.06;
        else if (char.age <= 80) dc = 0.12;
        else if (char.age <= 90) dc = 0.25;
        else if (char.age <= 100) dc = 0.45;
        else dc = 0.7;

        if (char.health < 30) dc *= 2;
        else if (char.health < 50) dc *= 1.5;
        else if (char.health > 80) dc *= 0.7;
        if (char.age >= 120) dc = 1;

        if (Math.random() < dc) {
            char.alive = false;
            char.deathCause = char.age >= 70 ? pick(DEATH_CAUSES.natural) : pick([...DEATH_CAUSES.illness, ...DEATH_CAUSES.accident]);
            this.state = 'dead';
            if (this.onDeath) this.onDeath(char);
            return true;
        }
        return false;
    }

    getHeirs() {
        const children = this.character.children.filter(c => c.alive);
        const heirs = [];
        // 所有活着的子女都可以作为继承人
        const sons = children.filter(c => c.gender === '男');
        const daughters = children.filter(c => c.gender === '女');
        // 优先显示儿子，再显示女儿，最多显示4个
        sons.forEach(s => heirs.push(s));
        daughters.forEach(d => heirs.push(d));
        return heirs.slice(0, 4);
    }

    getLifeScore() {
        const c = this.character;
        let s = c.age * 2 + c.totalWealth * 0.1 + c.reputation * 3 + c.children.length * 10 + c.properties.length * 15;
        if (c.career === 'scholar') s += 50;
        if (c.career === 'doctor') s += 30;
        s += c.careerLevel * 20;
        s += c.spouses.length * 8; // 妻妾加分
        // 孙辈加分
        let grandCount = 0;
        c.children.forEach(ch => { if (ch.children) grandCount += ch.children.length; });
        s += grandCount * 5;
        return Math.floor(s);
    }

    getLifeRating() {
        const s = this.getLifeScore();
        if (s >= 500) return { text: '名垂青史', emoji: '🌟' };
        if (s >= 350) return { text: '功成名就', emoji: '🏆' };
        if (s >= 250) return { text: '小有成就', emoji: '⭐' };
        if (s >= 150) return { text: '平凡一生', emoji: '🌿' };
        if (s >= 80) return { text: '坎坷人生', emoji: '🍂' };
        return { text: '命途多舛', emoji: '😢' };
    }

    // === 成就系统 ===
    checkAchievements() {
        const char = this.character;
        if (!char) return;

        ACHIEVEMENTS.forEach(ach => {
            // Check if already unlocked globally
            if (this.achievements.includes(ach.id)) return;

            // Check if condition met
            try {
                if (ach.condition(char)) {
                    // Unlock!
                    this.achievements.push(ach.id);
                    this.unlockedAchievementsThisRun.push(ach.id);
                    this.saveAchievements();

                    // Notification
                    this.yearEvents.push({
                        text: `🏆 获得成就：【${ach.name}】！${ach.desc}`,
                        type: 'important'
                    });
                    char.lifeEvents.push({ age: char.age, text: `🏆 获得成就：${ach.name}` });
                }
            } catch (e) {
                console.error(`Error checking achievement ${ach.id}:`, e);
            }
        });
    }

    // === 存档系统 ===
    static getExistingSaves() {
        const saves = [];
        for (let i = 1; i <= 2; i++) {
            const data = localStorage.getItem(`ancient_life_save_${i}`);
            if (data) {
                try {
                    const parsed = JSON.parse(data);
                    saves.push({
                        id: i,
                        name: parsed.name,
                        age: parsed.age,
                        generation: parsed.generation,
                        date: new Date(parsed.timestamp).toLocaleString()
                    });
                } catch (e) {
                    console.error('Save slot parse error:', e);
                }
            }
        }
        return saves;
    }

    saveGame(slotId) {
        if (!this.character) return false;
        const data = {
            character: this.character,
            state: this.state,
            yearEvents: this.yearEvents,
            achievements: this.achievements,
            name: this.character.name,
            age: this.character.age,
            generation: this.character.generation,
            timestamp: Date.now()
        };
        try {
            localStorage.setItem(`ancient_life_save_${slotId}`, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Save failed:', e);
            return false;
        }
    }

    loadGame(slotId) {
        try {
            const data = localStorage.getItem(`ancient_life_save_${slotId}`);
            if (!data) return false;
            const parsed = JSON.parse(data);

            // Reconstruct character with methods
            this.character = new Character(parsed.character);
            // Restore other state
            this.state = parsed.state;
            this.yearEvents = parsed.yearEvents || [];
            this.achievements = parsed.achievements || [];

            return true;
        } catch (e) {
            console.error('Load failed:', e);
            return false;
        }
    }
}
