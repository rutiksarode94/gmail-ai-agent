const { google } = require("googleapis");
const auth = require("../authorize");

async function createDraft(threadId, to, subject, messageText) {

  const gmail = google.gmail({ version: "v1", auth });

  const message =
    `To: ${to}\r\n` +
    `Subject: ${subject}\r\n` +
    `In-Reply-To: ${threadId}\r\n` +
    `References: ${threadId}\r\n\r\n` +
    `${messageText}`;

  const encodedMessage = Buffer.from(message)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  const res = await gmail.users.drafts.create({
    userId: "me",
    requestBody: {
      message: {
        raw: encodedMessage,
        threadId: threadId
      }
    }
  });

  console.log("Draft created:", res.data.id);
}

module.exports = createDraft;