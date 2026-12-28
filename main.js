const outputEl = document.getElementById("terminal-output");
const inputContainer = document.getElementById("input-container");
const inputEl = document.getElementById("terminal-input");

let isTyping = false;

// Утилита паузы
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Плавная печать одной строки посимвольно
async function typeLine(text, { speed = 22, className = "" } = {}) {
  const line = document.createElement("div");
  line.className = `line cursor ${className}`.trim();
  outputEl.appendChild(line);

  for (let i = 0; i < text.length; i++) {
    line.textContent += text[i];
    outputEl.scrollTop = outputEl.scrollHeight;
    await sleep(speed);
  }

  line.classList.remove("cursor");
}

// Вывод HTML-блока (удобно для кликабельных команд и ссылок)
function printHTML(html, className = "") {
  const line = document.createElement("div");
  line.className = `line ${className}`.trim();
  line.innerHTML = html;
  outputEl.appendChild(line);
  outputEl.scrollTop = outputEl.scrollHeight;
}

// База команд резюме (легко расширять)
const COMMANDS = {
  help: async () => {
    await typeLine("Доступные команды:", { speed: 15 });
    printHTML(
      `  <span class="cmd-link" data-cmd="about">about</span>    — кто я и чем занимаюсь\n` +
      `  <span class="cmd-link" data-cmd="projects">projects</span> — избранные работы\n` +
      `  <span class="cmd-link" data-cmd="contact">contact</span>  — как связаться\n` +
      `  <span class="cmd-link" data-cmd="clear">clear</span>    — очистить экран`
    );
  },
  about: async () => {
    await typeLine("[PROFILE] Имя / Никнейм — Роль / Специализация", { speed: 18 });
    await typeLine("Краткое описание опыта, подхода к работе и стека технологий.", { speed: 18 });
  },
  projects: async () => {
    await typeLine("[PROJECTS]", { speed: 15 });
    await typeLine("01. Project Alpha — описание проекта и технологий", { speed: 18 });
    await typeLine("02. Project Beta  — описание проекта и технологий", { speed: 18 });
  },
  contact: async () => {
    await typeLine("[CONTACTS]", { speed: 15 });
    printHTML(`  GitHub:   <a href="https://github.com" target="_blank" class="cmd-link">https://github.com</a>`);
    printHTML(`  Telegram: <a href="https://t.me" target="_blank" class="cmd-link">@username</a>`);
  },
  clear: async () => {
    outputEl.innerHTML = "";
  }
};

// Обработка выполнения команды
async function runCommand(rawCmd) {
  if (isTyping) return;
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd) return;

  isTyping = true;
  inputContainer.style.display = "none";

  printHTML(`guest@portfolio:~$ ${cmd}`, "cmd-echo");

  if (COMMANDS[cmd]) {
    await COMMANDS[cmd]();
  } else {
    await typeLine(`Команда не найдена: "${cmd}". Введите help для списка команд.`, { speed: 15 });
  }

  isTyping = false;
  inputContainer.style.display = "flex";
  inputEl.focus();
}

// Приветственный сценарий при загрузке страницы
async function bootSequence() {
  isTyping = true;
  await typeLine("Initializing system...", { speed: 25 });
  await sleep(300);
  await typeLine("Loading profile module [OK]", { speed: 20 });
  await sleep(200);
  await typeLine("Добро пожаловать. Введите или нажмите на команду ниже:", { speed: 20 });
  await COMMANDS.help();

  isTyping = false;
  inputContainer.style.display = "flex";
  inputEl.focus();
}

// Ввод с клавиатуры
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const val = inputEl.value;
    inputEl.value = "";
    runCommand(val);
  }
});

// Клик по интерактивным командам в тексте
outputEl.addEventListener("click", (e) => {
  const target = e.target.closest("[data-cmd]");
  if (target) {
    runCommand(target.dataset.cmd);
  }
});

// Фокус в поле ввода при клике в любое место окна терминала
document.querySelector(".terminal-window").addEventListener("click", (e) => {
  if (e.target.tagName !== "A" && !e.target.dataset.cmd) {
    inputEl.focus();
  }
});

bootSequence();
