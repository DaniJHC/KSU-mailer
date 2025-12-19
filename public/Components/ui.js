const subjectEl = document.getElementById("subject");
const htmlEl = document.getElementById("html");
const btn = document.getElementById("sendBtn");
const statusEl = document.getElementById("status");
const badge = document.getElementById("badge");

const loadBtn = document.getElementById("loadTplBtn");
const clearBtn = document.getElementById("clearBtn");

function setBadge(text) {
    if (badge) badge.textContent = text;
}

btn.addEventListener("click", async () => {
    const subject = subjectEl.value.trim();
    const html = htmlEl.value.trim();

    if (!subject) return alert("Введите тему письма");
    if (!html) return alert("Введите текст или HTML письма");

    btn.disabled = true;
    statusEl.textContent = "Запускаю рассылку...";
    setBadge("sending");

    try {
        const response = await fetch("/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ subject, html })
        });

        const text = await response.text();
        statusEl.textContent = text;
        setBadge("started");
    } catch (e) {
        statusEl.textContent = "Ошибка запуска рассылки";
        setBadge("error");
    } finally {
        btn.disabled = false;
    }
});

loadBtn.addEventListener("click", async () => {
    setBadge("loading");
    statusEl.textContent = "Загружаю template.html...";

    try {
        const res = await fetch("/template");
        const tpl = await res.text();
        htmlEl.value = tpl;

        statusEl.textContent = "Шаблон загружен";
        setBadge("template loaded");
    } catch (e) {
        statusEl.textContent = "Не удалось загрузить шаблон";
        setBadge("error");
    }
});

clearBtn.addEventListener("click", () => {
    htmlEl.value = "";
    statusEl.textContent = "Поле очищено";
    setBadge("cleared");
});
