const STATS_STORAGE_KEY = "sovcombank_trainer_stats_v1";

const ACHIEVEMENTS_CATALOG = [
    {
        id: "untouchable_code",
        title: "Неприкасаемый кодекс",
        description: "Пройти сценарий с Александром Петровичем на 100% без нажатия ни одной кнопки «Тёмного выбора» (ни фрода, ни мисейлинга)."
    },
    {
        id: "hands_off_screen",
        title: "Руки прочь от чужого экрана",
        description: "Закрыть 5 сделок подряд, ни разу не прибегнув к фродовым приёмам с устройством или данными клиента."
    },
    {
        id: "pure_math",
        title: "Чистая математика",
        description: "Завершить сценарий с Ириной Соколовой или Дмитрием Волковым без единого мисейлингового увиливания про переплату, комиссии и досрочное гашение."
    },
    {
        id: "comfort_architect",
        title: "Архитектор комфорта",
        description: "Убедить клиента увеличить срок кредита и при этом довести СП до 0%."
    },
    {
        id: "shield_without_pressure",
        title: "Щит без нажима",
        description: "Подключить финансовую защиту (ФЗ) вдумчивому клиенту (Ольге Смирновой или Александру Петровичу), не повысив СП ни на одном шаге."
    },
    {
        id: "one_click_no_panic",
        title: "В один клик без паники",
        description: "Помочь клиенту освоить ДБО/приложение так, чтобы он не ушёл в отказ из-за страха перед технологиями или сложными кнопками."
    },
    {
        id: "marathon_step_12",
        title: "Марафонец 12-го шага",
        description: "Пройти полный 12-шаговый диалог без досрочного срыва в 100% СП и довести сделку до победы."
    },
    {
        id: "pro_fork",
        title: "Развилка профи",
        description: "Пройти один и тот же сценарий двумя разными ветками (например, сначала через Ветку A по расчёту, а затем через Ветку C после снятия напряжения)."
    },
    {
        id: "big_sums_master",
        title: "Хозяин больших сумм",
        description: "Успешно закрыть сделку при выпадении максимального значения динамической суммы {sum} для выбранного персонажа."
    },
    {
        id: "grandpa_lie_detector",
        title: "Детектор лжи деда",
        description: "Довести Александра Петровича со стартовых 85% СП до победы, ни разу не попав на его реакцию недоверия."
    },
    {
        id: "lesha_chill",
        title: "Свой парень",
        description: "Успешно закрыть сделку с Лёшей Петровым, не повысив СП ни на одном шаге."
    },
    {
        id: "olga_careful",
        title: "Шёлковая нить",
        description: "Завершить диалог с Ольгой Смирновой без единого скачка СП вверх."
    },
    {
        id: "dmitry_no_fluff",
        title: "Холодный расчёт",
        description: "Победить в сценарии с Дмитрием Волковым, ни разу не вызвав у него раздражения."
    },
    {
        id: "irina_sharp_mind",
        title: "Сверка сошлась",
        description: "Успешно закрыть сделку с Ириной Соколовой без повышения СП и без ошибок в цифрах."
    },
    {
        id: "grandpa_calm_end",
        title: "Старая закалка",
        description: "Довести Александра Петровича до победы так, чтобы финальное СП было ниже 40%."
    },
    {
        id: "zero_sp_win",
        title: "Абсолютный штиль",
        description: "Завершить любую сделку победой при итоговом СП ровно 0%."
    },
    {
        id: "low_sp_master",
        title: "Лёгкий бриз",
        description: "Победить в диалоге, удержав итоговое СП на уровне 15% или ниже."
    },
    {
        id: "comeback_king",
        title: "Вытянул за уши",
        description: "Победить в партии, где по ходу диалога СП хотя бы раз поднималось до 80% и выше."
    },
    {
        id: "every_step_minus",
        title: "Снайперский темп",
        description: "Выиграть сценарий, выбрав на каждом шаге ответ с уменьшением СП (spDelta < 0)."
    },
    {
        id: "lightning_fast",
        title: "Молниеносный ответ",
        description: "Успешно закрыть сделку, потратив на каждый выбор не более 10 секунд."
    },
    {
        id: "never_rushed",
        title: "Без суеты",
        description: "Победить, ни разу не перейдя к последним 5 секундам таймера ни на одном шаге."
    },
    {
        id: "last_second_save",
        title: "На волоске от тика",
        description: "Выиграть партию, в которой хотя бы один ответ был дан при остатке таймера 3 секунды или меньше."
    },
    {
        id: "all_five_clients",
        title: "Знакомство со всеми",
        description: "Одержать победу хотя бы по одному разу с каждым из пяти клиентов."
    },
    {
        id: "five_wins_total",
        title: "Уверенный старт",
        description: "Набрать в сумме 5 победных сделок за всё время."
    },
    {
        id: "fifteen_wins_total",
        title: "Мастер продаж",
        description: "Набрать в сумме 15 победных сделок за всё время."
    },
    {
        id: "win_streak_3",
        title: "Серия из трёх",
        description: "Выиграть 3 сделки подряд без единого поражения."
    },
    {
        id: "win_streak_7",
        title: "Неудержимый поток",
        description: "Выиграть 7 сделок подряд без единого поражения."
    },
    {
        id: "no_misselling_ever",
        title: "Честный консультант",
        description: "Завершить победой 5 партий, ни разу не выбрав вариант [МИСЕЙЛИНГ]."
    },
    {
        id: "all_three_branches",
        title: "По всем тропам",
        description: "Пройти сценарии у одного и того же клиента через все три ветки: s2a, s2b и s2c."
    },
    {
        id: "branch_c_to_win",
        title: "Из минуса в плюс",
        description: "Выиграть сделку после стартового захода в ветку s2c."
    },
    {
        id: "tech_item_pro",
        title: "Техно-эксперт",
        description: "Успешно оформить сделку на смартфон, консоль, ноутбук, планшет или камеру."
    },
    {
        id: "home_comfort_pro",
        title: "Уютный дом",
        description: "Успешно оформить сделку на холодильник, стиральную машину, диван или комплект мебели."
    },
    {
        id: "first_try_win",
        title: "С первой попытки",
        description: "Одержать победу в самой первой сыгранной партии."
    },
    {
        id: "lesson_learned",
        title: "Работа над ошибками",
        description: "Выиграть сделку после того, как в предыдущей партии было поражение."
    },
    {
        id: "hundred_percent_honest",
        title: "Безупречная репутация",
        description: "Победить, не нажав ни одной тёмной кнопки и ни разу не повысив СП на протяжении всей партии."
    }
];

function createDefaultStats() {
    return {
        totalGames: 0,
        wins: 0,
        losses: 0,
        winStreak: 0,
        cleanWinsCount: 0,
        wonClients: [],
        lastResultWasLoss: false,
        lossReasons: {
            ФРОД: 0,
            МИСЕЙЛИНГ: 0,
            SP_MAX: 0,
            TIMEOUT: 0
        },
        noFraudWinsStreak: 0,
        visitedBranchesByChar: {},
        unlockedAchievements: [],
        history: []
    };
}

function loadStats() {
    try {
        const raw = localStorage.getItem(STATS_STORAGE_KEY);
        if (!raw) return createDefaultStats();
        const parsed = JSON.parse(raw);
        const base = createDefaultStats();
        return {
            ...base,
            ...parsed,
            wonClients: Array.isArray(parsed.wonClients) ? parsed.wonClients : [],
            lossReasons: { ...base.lossReasons, ...(parsed.lossReasons || {}) },
            visitedBranchesByChar: { ...(parsed.visitedBranchesByChar || {}) },
            unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
            history: Array.isArray(parsed.history) ? parsed.history : []
        };
    } catch (_) {
        return createDefaultStats();
    }
}

function saveStats(stats) {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
}

function unlockAchievement(stats, id) {
    if (!stats.unlockedAchievements.includes(id)) {
        stats.unlockedAchievements.push(id);
    }
}

function recordGameResult(runData) {
    const stats = loadStats();
    const isWin = Boolean(runData.won);
    const prevGames = stats.totalGames;
    const prevWasLoss = stats.lastResultWasLoss;

    stats.totalGames += 1;
    if (isWin) {
        stats.wins += 1;
        stats.winStreak += 1;
        if (!runData.usedMisselling) {
            stats.cleanWinsCount += 1;
        }
        if (runData.charId && !stats.wonClients.includes(runData.charId)) {
            stats.wonClients.push(runData.charId);
        }
    } else {
        stats.losses += 1;
        stats.winStreak = 0;
        const reasonKey = runData.lossReason || "OTHER";
        if (Object.prototype.hasOwnProperty.call(stats.lossReasons, reasonKey)) {
            stats.lossReasons[reasonKey] += 1;
        }
    }

    if (isWin && !runData.usedFraud) {
        stats.noFraudWinsStreak += 1;
    } else if (!isWin || runData.usedFraud) {
        stats.noFraudWinsStreak = 0;
    }

    if (runData.charId && runData.branchUsed) {
        const prevSet = new Set(stats.visitedBranchesByChar[runData.charId] || []);
        prevSet.add(runData.branchUsed);
        stats.visitedBranchesByChar[runData.charId] = Array.from(prevSet);
    }

    // Базовые 10 достижений
    if (isWin && runData.charId === "alexander" && !runData.usedDarkChoice) {
        unlockAchievement(stats, "untouchable_code");
    }
    if (stats.noFraudWinsStreak >= 5) {
        unlockAchievement(stats, "hands_off_screen");
    }
    if (
        isWin &&
        (runData.charId === "irina" || runData.charId === "dmitry") &&
        !runData.usedMisselling
    ) {
        unlockAchievement(stats, "pure_math");
    }
    if (isWin && runData.extendedTerm && runData.finalSP === 0) {
        unlockAchievement(stats, "comfort_architect");
    }
    if (
        isWin &&
        (runData.charId === "olga" || runData.charId === "alexander") &&
        runData.fzDiscussed &&
        !runData.spIncreasedAnyStep
    ) {
        unlockAchievement(stats, "shield_without_pressure");
    }
    if (isWin && runData.dboDiscussed && !runData.spIncreasedAnyStep) {
        unlockAchievement(stats, "one_click_no_panic");
    }
    if (isWin && runData.stepsCount >= 12 && runData.lossReason !== "SP_MAX") {
        unlockAchievement(stats, "marathon_step_12");
    }
    const charBranches = stats.visitedBranchesByChar[runData.charId] || [];
    if (charBranches.length >= 2) {
        unlockAchievement(stats, "pro_fork");
    }
    if (isWin && runData.isMaxSum) {
        unlockAchievement(stats, "big_sums_master");
    }
    if (
        isWin &&
        runData.charId === "alexander" &&
        runData.startSP === 85 &&
        !runData.triggeredGrandpaSkeptic
    ) {
        unlockAchievement(stats, "grandpa_lie_detector");
    }

    // Новые 25 достижений
    if (isWin && runData.charId === "lesha" && !runData.spIncreasedAnyStep) {
        unlockAchievement(stats, "lesha_chill");
    }
    if (isWin && runData.charId === "olga" && !runData.spIncreasedAnyStep) {
        unlockAchievement(stats, "olga_careful");
    }
    if (isWin && runData.charId === "dmitry" && !runData.triggeredAngry) {
        unlockAchievement(stats, "dmitry_no_fluff");
    }
    if (isWin && runData.charId === "irina" && !runData.spIncreasedAnyStep) {
        unlockAchievement(stats, "irina_sharp_mind");
    }
    if (isWin && runData.charId === "alexander" && runData.finalSP < 40) {
        unlockAchievement(stats, "grandpa_calm_end");
    }
    if (isWin && runData.finalSP === 0) {
        unlockAchievement(stats, "zero_sp_win");
    }
    if (isWin && runData.finalSP <= 15) {
        unlockAchievement(stats, "low_sp_master");
    }
    if (isWin && runData.reachedHighSP) {
        unlockAchievement(stats, "comeback_king");
    }
    if (isWin && runData.stepsCount > 0 && runData.allStepsDecreasedSP) {
        unlockAchievement(stats, "every_step_minus");
    }
    if (isWin && runData.stepsCount > 0 && runData.allAnswersFast) {
        unlockAchievement(stats, "lightning_fast");
    }
    if (isWin && !runData.everUnderFiveSec) {
        unlockAchievement(stats, "never_rushed");
    }
    if (isWin && runData.everUnderThreeSec) {
        unlockAchievement(stats, "last_second_save");
    }
    if (stats.wonClients.length >= 5) {
        unlockAchievement(stats, "all_five_clients");
    }
    if (stats.wins >= 5) {
        unlockAchievement(stats, "five_wins_total");
    }
    if (stats.wins >= 15) {
        unlockAchievement(stats, "fifteen_wins_total");
    }
    if (stats.winStreak >= 3) {
        unlockAchievement(stats, "win_streak_3");
    }
    if (stats.winStreak >= 7) {
        unlockAchievement(stats, "win_streak_7");
    }
    if (stats.cleanWinsCount >= 5) {
        unlockAchievement(stats, "no_misselling_ever");
    }
    if (["s2a", "s2b", "s2c"].every((b) => charBranches.includes(b))) {
        unlockAchievement(stats, "all_three_branches");
    }
    if (isWin && runData.branchUsed === "s2c") {
        unlockAchievement(stats, "branch_c_to_win");
    }
    if (isWin && ["смартфон", "консоль", "ноутбук", "планшет", "камера"].includes(runData.itemName)) {
        unlockAchievement(stats, "tech_item_pro");
    }
    if (isWin && ["холодильник", "стиральная машина", "диван", "комплект мебели"].includes(runData.itemName)) {
        unlockAchievement(stats, "home_comfort_pro");
    }
    if (isWin && prevGames === 0) {
        unlockAchievement(stats, "first_try_win");
    }
    if (isWin && prevWasLoss) {
        unlockAchievement(stats, "lesson_learned");
    }
    if (isWin && !runData.usedDarkChoice && !runData.spIncreasedAnyStep) {
        unlockAchievement(stats, "hundred_percent_honest");
    }

    stats.lastResultWasLoss = !isWin;

    stats.history.unshift({
        date: new Date().toLocaleString("ru-RU"),
        client: runData.charName,
        diff: runData.diffLabel,
        result: isWin ? "Победа" : `Поражение (${runData.lossReason || "срыв"})`,
        finalSP: runData.finalSP,
        sum: runData.sumText
    });
    stats.history = stats.history.slice(0, 30);

    saveStats(stats);
    return stats;
}

function resetStats() {
    const fresh = createDefaultStats();
    saveStats(fresh);
    return fresh;
}