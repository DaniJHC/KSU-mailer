// test-send-one.js
const nodemailer = require("nodemailer");
const config = require("./config");

async function main() {
    const transporter = nodemailer.createTransport({
        host: config.smtpHost,
        port: config.smtpPort,
        secure: false, // для 587 порта
        auth: {
            user: config.emailUser,
            pass: config.emailPass,
        },
    });

    try {
        const info = await transporter.sendMail({
            from: config.emailUser,
            to: config.emailUser,  // отправляем письмо себе
            subject: "Тестовое письмо от KSU Mailer",
            html: "<p>Если ты читаешь это письмо — всё работает 🎉</p>",
        });

        console.log("Письмо отправлено! ID:", info.messageId);
    } catch (err) {
        console.error("Ошибка при отправке письма:", err.message);
    }
}

main();
