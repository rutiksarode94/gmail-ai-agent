const gmail = require("../config/gmailAuth");

async function sendReply(threadId, replyMessage, to, subject) {
  const emailLines = [
    `To: ${to}`,
    `Subject: Re: ${subject}`,
    `Content-Type: text/plain; charset="UTF-8"`,
    ``,
    replyMessage
  ];

  const raw = Buffer.from(emailLines.join("\r\n"))
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  await gmail.users.messages.send({
    userId: "me",
    requestBody: {
      raw,
      threadId
    }
  });
}

module.exports = sendReply;