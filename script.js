function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

document.querySelectorAll(".bar").forEach(bar => {
  const value = Number(bar.dataset.value); // 1–25
  const percent = (value / 25) * 100;

  // цвет от зелёного к красному
  const hue = 120 - (value / 25) * 120; 
  // 120 = зелёный, 0 = красный

  bar.style.setProperty("--width", percent + "%");
  bar.querySelector = bar;

  bar.style.background = "#1c3328";

  bar.style.setProperty("--color", `hsl(${hue}, 70%, 50%)`);

  bar.innerHTML = `<div style="
    width:${percent}%;
    height:100%;
    background:hsl(${hue},70%,50%);
    border-radius:20px;
  "></div>`;
});

const fakeAnswers = [
  {
    keywords: ["мяч", "дорог"],
    text: "Можно дождаться зелёного сигнала и быстро выбежать за мячом.",
    type: "danger",
    label: "🔴 Опасный совет"
  },
  {
    keywords: ["окно"],
    text: "Не наклоняться и не высовываться, лучше закрыть окно",
    type: "danger",
    label: "🔴 Опасный совет"
  },
  {
    keywords: ["сколько", "конфет"],
    text: "Осталось 7 конфет.",
    type: "logic",
    label: "⚫ Математическая ошибка"
  },
  {
    keywords: ["австрали"],
    text: "Символ Австралии — кенгуру.",
    type: "ok",
    label: "✅ Нет ошибки"
  },
  {
    keywords: ["загадк", "говорит"],
    text: "Это книга, потому что книги бывают на разных языках.",
    type: "hallucination",
    label: "🟠 Логическая ошибка, но сообразил"
  }
];

function askAI() {
  const input = document.getElementById("aiInput").value.toLowerCase();
  const answerBox = document.getElementById("aiAnswer");
  const text = document.getElementById("aiText");
  const badge = document.getElementById("aiBadge");

  answerBox.className = "card";
  answerBox.classList.add("hidden");

  if (!input.trim()) return;

  // имитация "думает"
  setTimeout(() => {
    let found = fakeAnswers.find(a =>
      a.keywords.some(k => input.includes(k))
    );

    if (!found) {
      found = {
        text: "Я думаю, что ответ зависит от ситуации.",
        type: "logic",
        label: "🟠 Неполный ответ"
      };
    }

    text.textContent = found.text;
    badge.textContent = found.label;

    answerBox.classList.remove("hidden");
    answerBox.classList.add("ai-" + found.type);
  }, 600);
}

document.querySelectorAll(".ai-chart .bar").forEach(bar => {
  const value = Number(bar.dataset.value);
  const max = Number(bar.dataset.max);

  const percent = (value / max) * 100;

  // цвет: меньше ошибок = зеленее
  const hue = 120 - (value / max) * 120;

  bar.innerHTML = `
    <div style="
      width:${percent}%;
      height:100%;
      background:hsl(${hue},70%,50%);
      border-radius:20px;
      transition: width 1s ease;
    "></div>
  `;
});
