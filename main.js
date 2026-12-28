const outputEl = document.getElementById("terminal-output");
const inputContainer = document.getElementById("input-container");
const inputEl = document.getElementById("terminal-input");

let isTyping = false;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function typeLine(text, { speed = 18, className = "" } = {}) {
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

function printHTML(html, className = "") {
  const line = document.createElement("div");
  line.className = `line ${className}`.trim();
  line.innerHTML = html;
  outputEl.appendChild(line);
  outputEl.scrollTop = outputEl.scrollHeight;
}

const COMMANDS = {
  help: async () => {
    await typeLine("Available commands:", { speed: 12 });
    printHTML(
      `  <span class="cmd-link" data-cmd="about">about</span>     — background & focus\n` +
      `  <span class="cmd-link" data-cmd="works">works</span>     — selected projects\n` +
      `  <span class="cmd-link" data-cmd="contact">contact</span>   — links & inquiries\n` +
      `  <span class="cmd-link" data-cmd="clear">clear</span>     — clear output`
    );
  },
  about: async () => {
    await typeLine("NAME / ROLE", { speed: 15 });
    await typeLine("Multidisciplinary developer & digital artist exploring generative systems and web interfaces.", { speed: 15 });
  },
  works: async () => {
    await typeLine("SELECTED WORKS", { speed: 12 });
    await typeLine("01. Metamorph — generative audio-visual study", { speed: 15 });
    await typeLine("02. System II — interactive WebGL environment", { speed: 15 });
  },
  contact: async () => {
    await typeLine("CONTACT", { speed: 12 });
    printHTML(`  GitHub   <a href="https://github.com" target="_blank" class="cmd-link">https://github.com</a>`);
    printHTML(`  Email    <a href="mailto:hello@example.com" class="cmd-link">hello@example.com</a>`);
  },
  clear: async () => {
    outputEl.innerHTML = "";
  }
};

async function runCommand(rawCmd) {
  if (isTyping) return;
  const cmd = rawCmd.trim().toLowerCase();
  if (!cmd) return;

  isTyping = true;
  inputContainer.style.display = "none";

  printHTML(`visitor@metamorph:~$ ${cmd}`, "cmd-echo");

  if (COMMANDS[cmd]) {
    await COMMANDS[cmd]();
  } else {
    await typeLine(`command not found: ${cmd}. Type 'help' for available commands.`, { speed: 12 });
  }

  isTyping = false;
  inputContainer.style.display = "flex";
  inputEl.focus();
}

async function bootSequence() {
  isTyping = true;
  await typeLine("metamorph v0.1", { speed: 20 });
  await sleep(200);
  await typeLine("Ready. Select or enter a command:", { speed: 16 });
  await COMMANDS.help();

  isTyping = false;
  inputContainer.style.display = "flex";
  inputEl.focus();
}

inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const val = inputEl.value;
    inputEl.value = "";
    runCommand(val);
  }
});

outputEl.addEventListener("click", (e) => {
  const target = e.target.closest("[data-cmd]");
  if (target) {
    runCommand(target.dataset.cmd);
  }
});

document.querySelector(".terminal-window").addEventListener("click", (e) => {
  if (e.target.tagName !== "A" && !e.target.dataset.cmd) {
    inputEl.focus();
  }
});

bootSequence();
