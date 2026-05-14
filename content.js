function waitForReplyBox() {
  const observer = new MutationObserver(() => {
    // Gmail reply box selector
    const replyBoxes = document.querySelectorAll('[aria-label="Message Body"]');

    replyBoxes.forEach(box => {
      // Avoid adding button twice
      if (box.dataset.aiAttached) return;
      box.dataset.aiAttached = "true";

      // Create the suggest button
      const btn = document.createElement("button");
      btn.textContent = "✨ Suggest Reply";
      btn.style.cssText = `
        position: absolute;
        bottom: 60px;
        right: 16px;
        z-index: 9999;
        background: #4285f4;
        color: white;
        border: none;
        border-radius: 4px;
        padding: 8px 14px;
        font-size: 13px;
        cursor: pointer;
        box-shadow: 0 2px 6px rgba(0,0,0,0.2);
      `;

      btn.addEventListener("click", async () => {
        btn.textContent = "⏳ Generating...";
        btn.disabled = true;

        // Get the original email text
        const emailThread = document.querySelector(".a3s.aiL");
        const emailText = emailThread ? emailThread.innerText : "No email content found";

        // Get API key from storage
        chrome.storage.local.get("groqApiKey", async (data) => {
          const apiKey = data.groqApiKey;
          if (!apiKey) {
            alert("Please set your Groq API key by clicking the extension icon.");
            btn.textContent = "✨ Suggest Reply";
            btn.disabled = false;
            return;
          }

          try {
            const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
              },
              body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                  {
                    role: "user",
                    content: `You are a professional email assistant. Write a polite and concise reply to this email:\n\n${emailText}`
                  }
                ],
                max_tokens: 512
              })
            });

            const result = await response.json();
            const reply = result.choices[0].message.content;

            // Insert reply into Gmail reply box
            box.focus();
            document.execCommand("selectAll", false, null);
            document.execCommand("insertText", false, reply);

          } catch (err) {
            alert("Error generating reply: " + err.message);
          }

          btn.textContent = "✨ Suggest Reply";
          btn.disabled = false;
        });
      });

      // Attach button near the reply box
      const parent = box.closest(".iN");
      if (parent) {
        parent.style.position = "relative";
        parent.appendChild(btn);
      }
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

waitForReplyBox();