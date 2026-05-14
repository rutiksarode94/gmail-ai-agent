const gmail = require("../config/gmailAuth");

async function readEmails() {
  const res = await gmail.users.messages.list({
    userId: "me",
    maxResults: 5,
    q: "is:unread -from:noreply -from:no-reply -from:donotreply -from:do-not-reply"
  });

  const messages = res.data.messages || [];

  if (messages.length === 0) {
    console.log("No unread emails found.");
    return [];
  }

  const emails = [];

  for (const message of messages) {
    const msg = await gmail.users.messages.get({
      userId: "me",
      id: message.id,
      format: "full"
    });

    const headers = msg.data.payload.headers;
    const from    = headers.find(h => h.name === "From")?.value || "";
    const subject = headers.find(h => h.name === "Subject")?.value || "";

    const skipPatterns = ["noreply", "no-reply", "donotreply", "do-not-reply", "do_not_reply"];
    if (skipPatterns.some(p => from.toLowerCase().includes(p))) {
      console.log(`Skipping no-reply email from: ${from}`);
      continue;
    }

    let body = "";
    const parts = msg.data.payload.parts;

    if (parts) {
      const textPart = parts.find(p => p.mimeType === "text/plain");
      if (textPart?.body?.data) {
        body = Buffer.from(textPart.body.data, "base64").toString("utf-8");
      }
    } else if (msg.data.payload.body?.data) {
      body = Buffer.from(msg.data.payload.body.data, "base64").toString("utf-8");
    }

    emails.push({ id: message.id, threadId: message.threadId, from, subject, body });
  }

  console.log(`Found ${emails.length} emails to reply to.`);
  return emails;
}

module.exports = readEmails;