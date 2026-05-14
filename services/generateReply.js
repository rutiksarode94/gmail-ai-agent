require("dotenv").config();
const Groq = require("groq-sdk");

const client = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function generateReply(emailText, senderName, yourName) {
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: `You are a professional email assistant. Write a polite reply to this email.

Rules:
- Do NOT start with any intro sentence like "Here is a reply" or "Here is a polite reply to the email"
- Start directly with "Dear ${senderName},"
- End exactly with "Best regards,\n${yourName}"
- Do NOT use placeholders like [Your Name] or [Sender Name]

Email to reply to:
${emailText}`
        }
      ],
      max_tokens: 1024
    });

    return response.choices[0].message.content; // ← moved inside try

  } catch (e) {
    console.error("Error in generateReply:", e.message);
    return null; // ← safe fallback instead of crashing
  }
}

module.exports = generateReply;