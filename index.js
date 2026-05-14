require("dotenv").config();
const readEmails = require("./services/readEmails");
const generateReply = require("./services/generateReply");
const sendReply = require("./services/sendReply");
const getLoggedInUserName = require("./services/getUser");

const CHECK_INTERVAL = 1 * 60 * 1000;

async function runAgent() {
  console.log(" AI Agent checking emails...", new Date().toLocaleTimeString());

  try {
    const yourName = await getLoggedInUserName(); // ← fetches real name
    const emails = await readEmails();

    if (emails.length === 0) {
      console.log(" No unread emails found.");
      return;
    }

    for (const email of emails) {
      console.log("\n─────────────────────────────────────");
      console.log(`From    : ${email.from}`);
      console.log(`Subject : ${email.subject}`);
      console.log("─────────────────────────────────────");

      const senderName = email.from.split("<")[0].trim() || email.from;

      console.log(" Generating reply...");
      const reply = await generateReply(email.body, senderName, yourName);

      await sendReply(email.threadId, reply, email.from, email.subject);
      console.log(" Reply sent to:", email.from);
    }

  } catch (err) {
    console.error("Error in index file:", err.message);
  }
}

runAgent();
setInterval(runAgent, CHECK_INTERVAL);