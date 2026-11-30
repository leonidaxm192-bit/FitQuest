"use strict";

/* =========================
FITQUEST — ИСПРАВЛЕННЫЙ ОСНОВНОЙ КОД
========================= */

const $ = s => document.querySelector(s);

const today = () => {
const d = new Date();
return [
d.getFullYear(),
String(d.getMonth() + 1).padStart(2, "0"),
String(d.getDate()).padStart(2, "0")
].join("-");
};

const uid = () => Math.random().toString(36).slice(2, 10);

const exercises = {
"Приседание к стулу": ["Ноги и ягодицы", "Без оборудования", "Отведите таз назад, мягко коснитесь стула и вернитесь в исходное положение."],
"Отжимания от стены": ["Грудь и руки", "Стена", "Упритесь ладонями в стену, согните локти и плавно оттолкнитесь."],
"Ягодичный мост": ["Ягодицы", "Коврик", "Лёжа на спине с согнутыми коленями, плавно приподнимите таз."],
"Птица-собака": ["Корпус и спина", "Коврик", "На четвереньках вытяните противоположные руку и ногу."],
"Марш на месте": ["Ноги и координация", "Без оборудования", "Поочерёдно поднимайте стопы в комфортном ритме."],
"Подъём на носки": ["Икры", "Опора по желанию", "Плавно поднимитесь на носки и опуститесь."],
"Круги плечами": ["Плечи", "Без оборудования", "Медленно вращайте плечами вперёд и назад."],
"Кошка-корова": ["Спина", "Коврик", "На четвереньках мягко округлите спину, затем вернитесь в нейтральное положение."],
"Шаги в сторону": ["Ноги и координация", "Без оборудования", "Сделайте несколько небольших шагов в сторону."],
"Баланс на одной ноге": ["Баланс", "Опора рядом", "Перенесите вес на одну ногу, держась рядом с устойчивой опорой."],
"Спокойная ходьба": ["Общая активность", "Удобная обувь", "Идите в темпе, при котором можете спокойно разговаривать."],
"Поза ребёнка": ["Мягкая мобильность", "Коврик", "Из положения на коленях мягко опустите корпус вперёд."],
"Мягкая растяжка икр": ["Икры", "Стена по желанию", "Мягко отведите одну ногу назад и почувствуйте лёгкое натяжение."],
"Тяга горизонтального блока": ["Спина и руки", "Тренажёр", "Плавно потяните рукоять к корпусу."],
"Тяга верхнего блока": ["Спина и руки", "Тренажёр", "Плавно потяните рукоять к верхней части груди."],
"Жим от груди в тренажёре": ["Грудь и руки", "Тренажёр", "Плавно выжмите рукояти и вернитесь обратно."],
"Жим гантелей сидя": ["Плечи", "Лёгкие гантели", "Сидя с опорой, плавно поднимите гантели в комфортной амплитуде."],
"Шаги на невысокую платформу": ["Ноги", "Невысокая платформа", "Поочерёдно поднимайтесь на платформу и спускайтесь."],
"Тяга гантели с опорой": ["Спина", "Лёгкая гантель", "Опираясь одной рукой, плавно подтяните гантель."],
"Спокойное дыхание": ["Расслабление", "Без оборудования", "Дышите спокойно и естественно."]
};

const programs = [
["Full Body", "Общая подготовка", 25, "Дом", ["Приседание к стулу", "Отжимания от стены", "Ягодичный мост", "Птица-собака"]],
["Домашний старт", "Собственный вес", 18, "Дом", ["Марш на месте", "Приседание к стулу", "Отжимания от стены"]],
["Верх тела", "Силовая", 30, "Зал", ["Жим от груди в тренажёре", "Тяга горизонтального блока", "Жим гантелей сидя"]],
["Нижняя часть тела", "Силовая", 25, "Дом", ["Приседание к стулу", "Ягодичный мост", "Подъём на носки"]],
["Функциональный микс", "Функциональная", 20, "Дом", ["Марш на месте", "Птица-собака", "Шаги в сторону"]],
["Ровный ритм", "Кардио", 25, "Улица", ["Спокойная ходьба", "Марш на месте"]],
["Мобильность", "Мобильность", 15, "Дом", ["Круги плечами", "Кошка-корова", "Поза ребёнка"]],
["Растяжка", "Растяжка", 12, "Дом", ["Мягкая растяжка икр", "Спокойное дыхание"]],
["Координация", "Функциональная", 15, "Дом", ["Баланс на одной ноге", "Шаги в сторону", "Птица-собака"]],
["Знакомство с залом", "Силовая", 25, "Зал", ["Жим от груди в тренажёре", "Тяга верхнего блока", "Подъём на носки"]],
["Восстановительный день", "Восстановление", 12, "Дом", ["Спокойное дыхание", "Круги плечами"]],
["Прогулка", "Кардио", 30, "Улица", ["Спокойная ходьба"]]
].map((p, i) => ({
id: "p" + i,
name: p[0],
category: p[1],
minutes: p[2],
place: p[3],
exercises: p[4]
}));

const ranks = [
"Новичок", "Начинающий", "Любитель", "Спортсмен",
"Крепкий орешек", "Атлет", "Суператлет", "Мастер движения",
"Железный атлет", "Элита", "Мастер", "Грандмастер",
"Титан", "Легенда", "Чемпион"
];

const rankIcons = ["🌱", "🟢", "🥉", "🏃", "🪨", "💪", "🔥", "⚡", "🏋️", "💠", "🎖️", "👑", "🛡️", "🌌", "🏆"];

const levels = [
"Первый шаг", "Ритм", "Знакомство", "Уверенность", "Старт завершён",
"Привычка", "Возвращение", "Равновесие", "Постоянство", "Опора",
"Дисциплина", "Фокус", "Осознанность", "Ритм недели", "Стабильность",
"Развитие", "Новые навыки", "Исследователь", "Разнообразие", "Новый горизонт",
"Выносливость", "Мастерство движения", "Собранность", "Надёжность", "Точность",
"Глубина", "Свобода движения", "Опыт", "Новая глава", "Чемпионский путь"
];

const achievements = [
["first", "Первый шаг", "Заверши первое занятие", "👟", s => s.sessions.length >= 1],
["three", "Начало пути", "Заверши 3 занятия", "🌱", s => s.sessions.length >= 3],
["ten", "Постоянство", "Заверши 10 занятий", "📆", s => s.sessions.length >= 10],
["xp", "Первые 500 XP", "Накопи 500 XP", "⭐", s => s.xp >= 500],
["five", "Коллекционер", "Изучи 5 упражнений", "🧩", s => s.learned.length >= 5],
["programs", "Исследователь", "Попробуй 3 программы", "🧭", s => new Set(s.sessions.map(x => x.programId)).size >= 3],
["map", "Путь открыт", "Пройди 5 уровней карты", "🗺️", s => Math.floor(s.xp / 100) >= 5]
];

const initialState = {
onboarded: false,
profile: {
name: "Участник",
experience: "Начинающий",
place: "Дом",
theme: "dark",
avatar: "🧑‍🚀"
},
xp: 0,
sessions: [],
favorites: [],
favoriteExercises: [],
learned: [],
schedule: {},
restDays: [],
privacy: true
};

/* =========================
ЗАГРУЗКА И СОХРАНЕНИЕ
========================= */

function loadState() {
try {
const saved = localStorage.getItem("fitquest-v1");

if (!saved) {
return JSON.parse(JSON.stringify(initialState));
}

const parsed = JSON.parse(saved);

return {
...initialState,
...parsed,
profile: {
...initialState.profile,
...(parsed.profile || {})
},
sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
favoriteExercises: Array.isArray(parsed.favoriteExercises) ? parsed.favoriteExercises : [],
learned: Array.isArray(parsed.learned) ? parsed.learned : [],
schedule: parsed.schedule && typeof parsed.schedule === "object" ? parsed.schedule : {},
restDays: Array.isArray(parsed.restDays) ? parsed.restDays : [],
xp: Number.isFinite(parsed.xp) ? Math.max(0, parsed.xp) : 0
};
} catch (error) {
console.error("Ошибка загрузки FitQuest:", error);
return JSON.parse(JSON.stringify(initialState));
}
}

let state = loadState();

let page = "home";
let search = "";
let category = "Все";
let selectedDate = today();
let workout = null;
let timerInterval = null;
let timerSeconds = 60;

function save() {
try {
localStorage.setItem("fitquest-v1", JSON.stringify(state));
} catch (error) {
console.error("Ошибка сохранения FitQuest:", error);
toast("Не удалось сохранить прогресс");
}
}

/* =========================
ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
========================= */

function escapeHTML(value) {
return String(value).replace(/[&<>"']/g, c => ({
"&": "&amp;",
"<": "&lt;",
">": "&gt;",
'"': "&quot;",
"'": "&#39;"
})[c]);
}

function toast(message) {
let el = $("#toast");

if (!el) {
el = document.createElement("div");
el.id = "toast";
el.className = "toast";
document.body.appendChild(el);
}

el.textContent = message;
el.classList.add("show");

setTimeout(() => el.classList.remove("show"), 2500);
}

function level() {
return Math.min(30, Math.floor(state.xp / 100) + 1);
}

function rankIndex() {
const score = state.xp + state.sessions.length * 20;

const thresholds = [
0, 80, 190, 340, 520, 740, 990, 1280,
1610, 1980, 2380, 2820, 3300, 3820, 4400
];

let result = 0;

thresholds.forEach((v, i) => {
if (score >= v) result = i;
});

return result;
}

function earnedAchievements() {
return achievements.filter(a => a[4](state));
}

function go(target) {
page = target;
closeModal();
render();

window.scrollTo({
top: 0,
behavior: "smooth"
});
}

/* =========================
ШАПКА И КАРТОЧКИ
========================= */

// ВАЖНО: top переименована в appHeader,
// чтобы не конфликтовать с window.top.

function appHeader(title, subtitle = "FITQUEST · ТВОЙ ТЕМП") {
return `
<header class="top">
<div>
<div class="eyebrow">${subtitle}</div>
<h1 class="h1">${title}</h1>
</div>
<div class="top-actions">
<button class="btn secondary" onclick="toggleTheme()">◐ Тема</button>
</div>
</header>`;
}

function stat(label, value, note = "") {
return `<div class="card">
<div class="stat-label">${label}</div>
<div class="stat">${value}</div>
<div class="stat-label">${note}</div>
</div>`;
}

function progressBar(value) {
const safeValue = Math.max(0, Math.min(100, Number(value) || 0));

return `<div class="progress">
<i style="width:${safeValue}%"></i>
</div>`;
}

function rankCard() {
const i = rankIndex();

return `<div class="rank-card">
<div class="row">
<div>
<div class="eyebrow">ТВОЙ СПОРТИВНЫЙ РАНГ</div>
<div class="rank-name">${ranks[i]}</div>
<div style="color:#c5d6c6;font-size:12px">Ранг ${i + 1} из 15</div>
</div>
<div class="rank-emblem">${rankIcons[i]}</div>
</div>
<div style="margin-top:15px">${progressBar(state.xp % 100)}</div>
<p style="color:#c5d6c6;font-size:11px">${state.xp} XP накоплено</p>
</div>`;
}

/* =========================
ГЛАВНАЯ
========================= */

function homePage() {
const suggested = programs.find(p => p.place === state.profile.place) || programs[0];

return `
${appHeader("Привет, " + escapeHTML(state.profile.name) + " 👋")}

<section class="card hero">
<div class="eyebrow">ТВОЙ ПЕРСОНАЛЬНЫЙ ФИТНЕС-ПУТЬ</div>
<h2>Каждый шаг имеет значение!</h2>
<p class="muted">Занимайся в комфортном темпе и отмечай свой прогресс.</p>

<div class="row" style="margin-top:18px">
<div>
<div class="stat">${state.xp} XP</div>
<div class="stat-label">Твой опыт</div>
</div>
<span class="tag green">Уровень ${level()}</span>
</div>

${progressBar(state.xp % 100)}
<p class="stat-label">${state.xp % 100}/100 XP до следующего уровня</p>
</section>

<div class="grid g3" style="margin-top:16px">
${stat("Занятий", state.sessions.length, "в истории")}
${stat("Упражнений", state.learned.length, "изучено")}
${stat("Достижений", earnedAchievements().length, "получено")}
</div>

<div class="section-title">Рекомендуемая программа</div>
<div class="grid g2">${programCard(suggested)}</div>

<div class="section-title">Твой ранг</div>
${rankCard()}

<div class="section-title">Быстрый доступ</div>
<div class="grid g2">
<button class="btn" onclick="go('library')">Тренировки</button>
<button class="btn secondary" onclick="go('map')">Карта уровней</button>
<button class="btn secondary" onclick="go('calendar')">Календарь</button>
<button class="btn secondary" onclick="go('achievements')">Достижения</button>
</div>`;
}

function programCard(p) {
return `<article class="program">
<div class="row">
<span class="tag">${p.category}</span>
<span class="tag">${p.minutes} мин</span>
</div>

<h3 style="margin-top:12px">${p.name}</h3>
<p>${p.place} · Комфортный темп</p>

<div class="row" style="margin-top:12px">
<button class="btn secondary small" onclick="details('${p.id}')">Подробнее</button>
<button class="btn small" onclick="startWorkout('${p.id}')">Начать</button>
</div>
</article>`;
}

/* =========================
БИБЛИОТЕКА
========================= */

function libraryPage() {
const list = programs.filter(p =>
(category === "Все" || p.category === category) &&
(p.name + " " + p.category + " " + p.place)
.toLowerCase()
.includes(search.toLowerCase())
);

const categories = ["Все", ...new Set(programs.map(p => p.category))];

return `
${appHeader("Тренировки", "БИБЛИОТЕКА ПРОГРАММ")}

<input
class="field"
placeholder="Поиск тренировок..."
value="${escapeHTML(search)}"
oninput="search=this.value;render()"
>

<div class="filters">
${categories.map(c => `
<button
class="tag ${category === c ? "green" : ""}"
onclick="category='${c}';render()"
>${c}</button>
`).join("")}
</div>

<div class="grid g2">
${list.length ? list.map(programCard).join("") : '<div class="empty">Ничего не найдено.</div>'}
</div>

<div class="section-title">Библиотека упражнений</div>

<div class="grid g2">
${Object.entries(exercises).map(([name, data]) => `
<article class="exercise">
<h3>${name}</h3>
<p>${data[0]} · ${data[1]}</p>
<button
class="btn secondary small"
style="margin-top:10px"
onclick="exerciseDetails('${name}')"
>Подробнее</button>
</article>
`).join("")}
</div>`;
}

function details(id) {
const p = programs.find(x => x.id === id);
if (!p) return;

modal(`
<h2>${p.name}</h2>
<p class="muted">${p.category} · ${p.minutes} минут · ${p.place}</p>
<h3>Упражнения</h3>

<div class="stack">
${p.exercises.map((x, i) => `
<div class="exercise">${i + 1}. ${x}</div>
`).join("")}
</div>

<p class="muted">Выполняй движения без боли и в комфортной амплитуде.</p>
<button class="btn" onclick="closeModal();startWorkout('${id}')">Начать тренировку</button>
`);
}

function exerciseDetails(name) {
const d = exercises[name];
if (!d) return;

modal(`
<h2>${name}</h2>
<span class="tag">${d[0]}</span>
<p><b>Оборудование:</b> ${d[1]}</p>
<h3>Как выполнять</h3>
<p>${d[2]}</p>
<p class="muted">Если движение вызывает боль или неприятные ощущения, остановись.</p>
<button class="btn" onclick="learnExercise('${name}')">Отметить изученным</button>
`);
}

function learnExercise(name) {
if (!state.learned.includes(name)) {
state.learned.push(name);
}

save();
closeModal();
render();
toast("Упражнение добавлено!");
}

/* =========================
ТРЕНИРОВКА
========================= */

function startWorkout(id) {
const p = programs.find(x => x.id === id);
if (!p) return;

clearInterval(timerInterval);
timerInterval = null;

workout = {
id: p.id,
name: p.name,
exercises: p.exercises.map(name => ({
name,
done: false
})),
index: 0,
started: Date.now()
};

page = "workout";
closeModal();
render();
}

function workoutPage() {
if (!workout) {
return `${appHeader("Тренировка")}<p>Тренировка не выбрана.</p>`;
}

const current = workout.exercises[workout.index];

if (!current) {
return `${appHeader("Тренировка")}<p>Упражнения закончились.</p>`;
}

const done = workout.exercises.filter(x => x.done).length;
const percent = done / workout.exercises.length * 100;
const info = exercises[current.name];

return `
${appHeader("Твоя тренировка", "ЗАНИМАЙСЯ В СВОЁМ ТЕМПЕ")}

<div class="card">
<div class="row">
<b>${workout.name}</b>
<span class="tag">${done}/${workout.exercises.length}</span>
</div>

${progressBar(percent)}

<div class="workout-step">
<div class="eyebrow">УПРАЖНЕНИЕ ${workout.index + 1}</div>
<h2>${current.name}</h2>
<p class="muted">${info?.[0] || ""}</p>
<p>${info?.[2] || ""}</p>

<button class="btn" onclick="markExercise()">
${current.done ? "✓ Выполнено" : "Отметить выполненным"}
</button>
</div>

<div class="row" style="flex-wrap:wrap">
<button class="btn secondary" onclick="skipExercise()">Пропустить</button>
<button class="btn secondary" onclick="restTimer()">Таймер отдыха</button>
<button class="btn" onclick="nextExercise()">Далее →</button>
</div>

<button class="btn ghost" style="margin-top:15px" onclick="finishWorkout()">Завершить занятие</button>
</div>

<div class="section-title">Список упражнений</div>

<div class="card stack">
${workout.exercises.map((x, i) => `
<div class="row">
<span>${x.done ? "✓" : "○"} ${i + 1}. ${x.name}</span>
<span class="tag">
${x.done ? "Готово" : i === workout.index ? "Сейчас" : "Далее"}
</span>
</div>
`).join("")}
</div>`;
}

function markExercise() {
if (!workout) return;

const x = workout.exercises[workout.index];
if (!x) return;

x.done = true;

if (!state.learned.includes(x.name)) {
state.learned.push(x.name);
}

save();
render();
}

function nextExercise() {
if (!workout) return;

if (workout.index < workout.exercises.length - 1) {
workout.index++;
render();
} else {
finishWorkout();
}
}

// Пропуск больше не отмечает упражнение выполненным.
function skipExercise() {
if (!workout) return;

if (workout.index < workout.exercises.length - 1) {
workout.index++;
render();
} else {
finishWorkout();
}
}

function finishWorkout() {
if (!workout) return;

clearInterval(timerInterval);
timerInterval = null;

const done = workout.exercises.filter(x => x.done).length;

if (!done) {
workout = null;
go("home");
toast("Занятие остановлено");
return;
}

const earnedXP = 20 + done * 5;
const duration = Math.max(
1,
Math.round((Date.now() - workout.started) / 60000)
);

state.sessions.push({
date: today(),
name: workout.name,
programId: workout.id,
duration,
done,
xp: earnedXP
});

state.xp += earnedXP;
workout = null;

save();

page = "home";
render();

modal(`
<div style="text-align:center">
<div style="font-size:45px">🏆</div>
<h2>Отличная работа!</h2>
<p>Тренировка сохранена.</p>
<div class="stat">+${earnedXP} XP</div>
<p class="muted">Выполнено упражнений: ${done}</p>
<button class="btn" onclick="closeModal();go('progress')">
Посмотреть прогресс
</button>
</div>
`);
}

/* =========================
ПРОГРЕСС
========================= */

function progressPage() {
const sessions = state.sessions.slice().reverse();

return `
${appHeader("Мой прогресс", "ТВОИ РЕЗУЛЬТАТЫ")}

<div class="grid g3">
${stat("Занятий", state.sessions.length)}
${stat("Опыт", state.xp + " XP")}
${stat("Уровень", level())}
</div>

<div class="section-title">Уровень развития</div>

<div class="card">
<div class="row">
<b>Уровень ${level()}</b>
<span>${state.xp % 100}/100 XP</span>
</div>
${progressBar(state.xp % 100)}
</div>

<div class="section-title">История тренировок</div>

<div class="card">
${sessions.length ? sessions.map(s => `
<div class="row" style="padding:10px 0;border-bottom:1px solid var(--line)">
<div>
<b>${escapeHTML(s.name)}</b>
<div class="muted">${s.date} · ${s.duration} мин</div>
</div>
<span class="tag green">+${s.xp} XP</span>
</div>
`).join("") : '<div class="empty">Пока нет завершённых тренировок.</div>'}
</div>`;
}

/* =========================
КАРТА УРОВНЕЙ
========================= */

function mapPage() {
return `
${appHeader("Карта развития", "30 УРОВНЕЙ")}

<div class="card">
<div class="row">
<b>Твой путь</b>
<span>${Math.min(30, Math.floor(state.xp / 100))}/30</span>
</div>

${progressBar(Math.min(100, state.xp / 30))}
<p class="muted">Каждые 100 XP открывают следующий уровень.</p>
</div>

${Array.from({ length: 6 }, (_, stage) => `
<div class="section-title">Этап ${stage + 1}</div>

<div class="level-map">
${levels.slice(stage * 5, stage * 5 + 5).map((name, i) => {
const n = stage * 5 + i + 1;
const unlocked = state.xp >= n * 100;

return `
<button class="node ${unlocked ? "done" : ""}" onclick="levelDetails(${n})">
<span>УРОВЕНЬ ${n}</span>
<strong>${name}</strong>
<span>${n * 100} XP ${unlocked ? "✓" : "🔒"}</span>
</button>
`;
}).join("")}
</div>
`).join("")}`;
}

function levelDetails(n) {
modal(`
<h2>Уровень ${n}</h2>
<p>${levels[n - 1]}</p>
<p class="muted">Нужно накопить ${n * 100} XP.</p>
<span class="tag ${state.xp >= n * 100 ? "green" : ""}">
${state.xp >= n * 100 ? "Уровень открыт" : "Пока закрыт"}
</span>
`);
}

/* =========================
ДОСТИЖЕНИЯ
========================= */

function achievementsPage() {
return `
${appHeader("Достижения", "ТВОИ МАЛЕНЬКИЕ ПОБЕДЫ")}

<div class="grid g3">
${achievements.map(a => {
const unlocked = a[4](state);

return `
<div class="achievement ${unlocked ? "" : "locked"}">
<div class="medal">${a[3]}</div>
<b>${a[1]}</b>
<p class="muted">${a[2]}</p>
<span class="tag ${unlocked ? "green" : ""}">
${unlocked ? "Получено" : "Впереди"}
</span>
</div>
`;
}).join("")}
</div>`;
}

/* =========================
КАЛЕНДАРЬ
========================= */

function calendarPage() {
const d = new Date(selectedDate + "T12:00:00");

const year = d.getFullYear();
const month = d.getMonth();
const offset = (new Date(year, month, 1).getDay() + 6) % 7;
const days = new Date(year, month + 1, 0).getDate();

const names = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

let cells = Array.from({ length: offset }, () => "<div></div>");

for (let i = 1; i <= days; i++) {
const key = [
year,
String(month + 1).padStart(2, "0"),
String(i).padStart(2, "0")
].join("-");

const has = state.sessions.some(s => s.date === key);

cells.push(`
<button
class="day ${key === today() ? "today" : ""} ${has ? "has" : ""}"
onclick="selectDate('${key}')"
>
${i}${has ? "<small>✓ Занятие</small>" : ""}
</button>
`);
}

const monthName = new Intl.DateTimeFormat("ru", {
month: "long",
year: "numeric"
}).format(d);

return `
${appHeader("Календарь", "ТВОЯ АКТИВНОСТЬ")}

<div class="card">
<div class="row">
<button class="btn secondary small" onclick="changeMonth(-1)">←</button>
<b>${monthName}</b>
<button class="btn secondary small" onclick="changeMonth(1)">→</button>
</div>

<div class="calendar" style="margin-top:15px">
${names.map(x => `<div class="muted" style="text-align:center">${x}</div>`).join("")}
${cells.join("")}
</div>
</div>

<div class="section-title">${selectedDate}</div>

<div class="card">
${state.sessions.filter(s => s.date === selectedDate).map(s => `
<p>✓ ${escapeHTML(s.name)} · ${s.duration} мин</p>
`).join("") || "На эту дату занятий пока нет."}

<div class="row" style="margin-top:12px">
<button class="btn secondary small" onclick="scheduleFor('${selectedDate}')">
Запланировать
</button>
<button class="btn ghost small" onclick="markRest('${selectedDate}')">
Отметить отдых
</button>
</div>

${state.restDays.includes(selectedDate) ? '<p class="muted">🌿 День отдыха</p>' : ""}
</div>`;
}

function selectDate(date) {
selectedDate = date;
render();
}

function changeMonth(amount) {
const d = new Date(selectedDate + "T12:00:00");

d.setDate(1);
d.setMonth(d.getMonth() + amount);

selectedDate = [
d.getFullYear(),
String(d.getMonth() + 1).padStart(2, "0"),
String(d.getDate()).padStart(2, "0")
].join("-");

render();
}

function scheduleFor(date) {
modal(`
<h2>Запланировать занятие</h2>

<div class="stack">
${programs.map(p => `
<button
class="btn secondary"
onclick="saveSchedule('${date}','${p.id}')"
>${p.name}</button>
`).join("")}
</div>
`);
}

function saveSchedule(date, programId) {
state.schedule[date] = programId;
save();
closeModal();
render();
toast("Занятие запланировано");
}

function markRest(date) {
if (state.restDays.includes(date)) {
state.restDays = state.restDays.filter(x => x !== date);
} else {
state.restDays.push(date);
}

save();
render();
}

/* =========================
ПРОФИЛЬ
========================= */

function profilePage() {
return `
${appHeader("Профиль", "ТВОИ НАСТРОЙКИ")}

<div class="card">
<div class="row">
<div>
<div class="eyebrow">УЧАСТНИК FITQUEST</div>
<h2>${escapeHTML(state.profile.name)}</h2>
<p class="muted">${escapeHTML(state.profile.experience)} · ${escapeHTML(state.profile.place)}</p>
</div>
<div style="font-size:45px">${escapeHTML(state.profile.avatar)}</div>
</div>

<button class="btn secondary small" onclick="editProfile()">Изменить профиль</button>
</div>

<div class="section-title">Твой спортивный ранг</div>
${rankCard()}

<div class="section-title">Настройки</div>

<div class="card stack">
<button class="btn secondary" onclick="toggleTheme()">Сменить тему</button>
<button class="btn secondary" onclick="exportData()">Экспортировать прогресс</button>
<button class="btn ghost" onclick="resetData()">Сбросить прогресс</button>
</div>

<p class="muted">Прогресс сохраняется в браузере на этом устройстве.</p>`;
}

function editProfile() {
modal(`
<h2>Изменить профиль</h2>

<label class="field-label">Имя</label>
<input class="field" id="profileName" value="${escapeHTML(state.profile.name)}">

<label class="field-label" style="margin-top:12px">Аватар (эмодзи)</label>
<input class="field" id="profileAvatar" value="${escapeHTML(state.profile.avatar)}">

<label class="field-label" style="margin-top:12px">Опыт</label>
<select class="field" id="profileExperience">
<option>Начинающий</option>
<option>Продолжающий</option>
<option>Продвинутый</option>
</select>

<label class="field-label" style="margin-top:12px">Место тренировок</label>
<select class="field" id="profilePlace">
<option>Дом</option>
<option>Зал</option>
<option>Улица</option>
</select>

<button class="btn" style="margin-top:15px" onclick="saveProfile()">Сохранить</button>
`);

$("#profileExperience").value = state.profile.experience;
$("#profilePlace").value = state.profile.place;
}

function saveProfile() {
state.profile.name = $("#profileName").value.trim() || "Участник";
state.profile.avatar = $("#profileAvatar").value.trim() || "🧑‍🚀";
state.profile.experience = $("#profileExperience").value;
state.profile.place = $("#profilePlace").value;

save();
closeModal();
render();
toast("Профиль сохранён");
}

function toggleTheme() {
state.profile.theme = state.profile.theme === "light" ? "dark" : "light";

save();
render();
}

/* =========================
РЕЙТИНГ
========================= */

function leaderboardPage() {
return `
${appHeader("Спортивный рейтинг", "ТВОЙ ЛИЧНЫЙ ТИТУЛ")}

${rankCard()}

<div class="card" style="margin-top:15px">
<h3>Система рангов</h3>

${ranks.map((r, i) => `
<div class="row" style="padding:8px 0;border-bottom:1px solid var(--line)">
<span>${rankIcons[i]} ${r}</span>
<span class="tag">${i + 1}/15</span>
</div>
`).join("")}

<p class="muted">Это локальная система рангов. Общий онлайн-рейтинг требует отдельного сервера.</p>
</div>`;
}

/* =========================
МОДАЛЬНЫЕ ОКНА
========================= */

function modal(html) {
closeModal();

const div = document.createElement("div");
div.id = "modal-root";
div.className = "modal-back";

div.innerHTML = `
<div class="modal">
${html}
<button class="close" style="margin-top:15px" onclick="closeModal()">
Закрыть ✕
</button>
</div>
`;

div.addEventListener("click", e => {
if (e.target === div) closeModal();
});

document.body.appendChild(div);
}

function closeModal() {
const el = $("#modal-root");

if (el) el.remove();

// Останавливаем таймер при закрытии окна.
if (timerInterval) {
clearInterval(timerInterval);
timerInterval = null;
}
}

/* =========================
ТАЙМЕР ОТДЫХА
========================= */

function restTimer() {
timerSeconds = 60;

modal(`
<h2>Таймер отдыха</h2>
<div class="timer" id="timerDisplay">01:00</div>

<div class="row">
<button class="btn secondary" onclick="adjustTimer(-15)">−15 сек</button>
<button class="btn" onclick="startTimer()">Старт / Пауза</button>
<button class="btn secondary" onclick="adjustTimer(15)">+15 сек</button>
</div>
`);
}

function adjustTimer(amount) {
timerSeconds = Math.max(0, timerSeconds + amount);
updateTimer();
}

function updateTimer() {
const el = $("#timerDisplay");

if (el) {
const minutes = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
const seconds = String(timerSeconds % 60).padStart(2, "0");

el.textContent = `${minutes}:${seconds}`;
}
}

function startTimer() {
if (timerInterval) {
clearInterval(timerInterval);
timerInterval = null;
return;
}

if (timerSeconds <= 0) {
toast("Сначала установи время");
return;
}

timerInterval = setInterval(() => {
if (timerSeconds > 0) {
timerSeconds--;
updateTimer();
}

if (timerSeconds <= 0) {
clearInterval(timerInterval);
timerInterval = null;
toast("Таймер завершён");
}
}, 1000);
}

/* =========================
ЭКСПОРТ И СБРОС
========================= */

function exportData() {
const blob = new Blob(
[JSON.stringify(state, null, 2)],
{ type: "application/json" }
);

const url = URL.createObjectURL(blob);
const a = document.createElement("a");

a.href = url;
a.download = "fitquest-progress.json";

document.body.appendChild(a);
a.click();
a.remove();

setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function resetData() {
modal(`
<h2>Сбросить прогресс?</h2>
<p class="muted">Все сохранённые занятия и настройки будут удалены из этого браузера.</p>

<button
class="btn"
onclick="localStorage.removeItem('fitquest-v1');location.reload()"
>Подтвердить</button>
`);
}

/* =========================
ПЕРВЫЙ ЗАПУСК
========================= */

function onboarding() {
modal(`
<div class="eyebrow">ПЕРВЫЙ ЗАПУСК</div>
<h2>Добро пожаловать в FitQuest!</h2>
<p class="muted">Давай настроим твой профиль.</p>

<label class="field-label">Имя или псевдоним</label>
<input class="field" id="newName" placeholder="Твоё имя">

<label class="field-label" style="margin-top:12px">Уровень опыта</label>
<select class="field" id="newExperience">
<option>Начинающий</option>
<option>Продолжающий</option>
<option>Продвинутый</option>
</select>

<label class="field-label" style="margin-top:12px">Где будешь заниматься?</label>
<select class="field" id="newPlace">
<option>Дом</option>
<option>Зал</option>
<option>Улица</option>
</select>

<button class="btn" style="margin-top:15px" onclick="finishOnboarding()">
Начать →
</button>
`);
}

function finishOnboarding() {
state.profile.name = $("#newName").value.trim() || "Участник";
state.profile.experience = $("#newExperience").value;
state.profile.place = $("#newPlace").value;
state.onboarded = true;

save();
closeModal();
render();
}

/* =========================
ОТРИСОВКА ПРИЛОЖЕНИЯ
========================= */

function render() {
document.documentElement.classList.toggle(
"light",
state.profile.theme === "light"
);

let content = "";

switch (page) {
case "home":
content = homePage();
break;

case "library":
content = libraryPage();
break;

case "workout":
content = workoutPage();
break;

case "progress":
content = progressPage();
break;

case "map":
content = mapPage();
break;

case "calendar":
content = calendarPage();
break;

case "profile":
content = profilePage();
break;

case "achievements":
content = achievementsPage();
break;

case "leaderboard":
content = leaderboardPage();
break;

default:
content = homePage();
}

const navItems = [
["home", "⌂", "Главная"],
["library", "▤", "Тренировки"],
["progress", "⌁", "Прогресс"],
["calendar", "▦", "Календарь"],
["profile", "◎", "Профиль"],
["map", "🗺️", "Карта"],
["achievements", "✧", "Значки"],
["leaderboard", "🏆", "Рейтинг"]
];

const navHTML = navItems.map(([id, icon, label]) => `
<button class="${page === id ? "active" : ""}" onclick="go('${id}')">
<span class="ico">${icon}</span>${label}
</button>
`).join("");

let app = $("#app");

if (!app) {
document.body.innerHTML = '<div id="app"></div>';
app = $("#app");
}

app.innerHTML = `
<div class="shell">
<aside class="side">
<div class="brand">FIT<b>QUEST</b></div>
<nav class="nav">${navHTML}</nav>
<div class="side-foot">
Твой путь. Твой темп.<br>
Каждый шаг имеет значение.
</div>
</aside>

<main class="main">${content}</main>
</div>

<nav class="mobile-nav">
${navItems.slice(0, 5).map(([id, icon, label]) => `
<button class="${page === id ? "active" : ""}" onclick="go('${id}')">
<span>${icon}</span>${label}
</button>
`).join("")}
</nav>

<div id="toast" class="toast"></div>
`;
}

/* =========================
ГЛОБАЛЬНЫЕ ФУНКЦИИ
ДЛЯ HTML-ОБРАБОТЧИКОВ
========================= */

Object.assign(window, {
go,
details,
exerciseDetails,
learnExercise,
startWorkout,
markExercise,
nextExercise,
skipExercise,
finishWorkout,
toggleTheme,
levelDetails,
selectDate,
changeMonth,
scheduleFor,
saveSchedule,
markRest,
editProfile,
saveProfile,
exportData,
resetData,
restTimer,
adjustTimer,
startTimer,
closeModal,
finishOnboarding
});

/* =========================
ЗАПУСК
========================= */

render();

if (!state.onboarded) {
setTimeout(onboarding, 300);
}

// Service Worker подключается только через HTTP/HTTPS,
// при открытии через file:// он не запускается.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
navigator.serviceWorker.register("./sw.js").catch(error => {
console.warn("Service Worker не подключён:", error);
});
}