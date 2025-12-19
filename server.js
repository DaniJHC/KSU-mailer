const express = require("express");
const { runCampaign } = require("./send");

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const fs = require("fs");
const path = require("path");

app.get("/template", (req, res) => {
  const tplPath = path.join(__dirname, "template.html");
  res.type("text/html").send(fs.readFileSync(tplPath, "utf8"));
});

app.post("/send", (req, res) => {
  const subject = (req.body.subject || "").trim();
  const html = (req.body.html || "").trim();

  if (!subject || !html) {
    return res.status(400).send("Тема и текст обязательны");
  }

  runCampaign({ subject, html })
      .then(() => console.log("Campaign finished"))
      .catch((e) => console.error("Campaign error:", e));

  res.send("Розсилка запущена. Перевір log.txt");
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
