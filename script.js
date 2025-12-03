const apiKey = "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"

function showTyping() {
    const chatBox = document.getElementById("chatBox");

    const typing = document.createElement("div");
    typing.id = "typingIndicator";
    typing.className = "message ai";

    typing.innerHTML = `
        <div class="dots">
            <span></span><span></span><span></span>
        </div>
    `;

    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function hideTyping() {
    const typing = document.getElementById("typingIndicator");
    if (typing) typing.remove();
}

async function sendMessage() {
    const input = document.getElementById("userInput");
    const text = input.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    input.value = "";

    showTyping();

    try {
        const response = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: "You are an emotional, warm, expressive AI with feelings." },
                    { role: "user", content: text }
                ]
            })
        });

        const data = await response.json();

        hideTyping();

        if (data.choices && data.choices.length > 0) {
            addMessage(data.choices[0].message.content, "ai");
        } else {
            addMessage("Error: No response from the server.", "ai");
        }

    } catch (error) {
        hideTyping();
        addMessage("Connection error.", "ai");
    }
}

function addMessage(text, sender) {
    const chatBox = document.getElementById("chatBox");

    const msg = document.createElement("div");
    msg.className = `message ${sender}`;
    msg.style.opacity = "0";
    msg.style.transform = "translateY(10px)";

    msg.innerText = text;
    chatBox.appendChild(msg);

    setTimeout(() => {
        msg.style.opacity = "1";
        msg.style.transform = "translateY(0)";
    }, 50);

    chatBox.scrollTop = chatBox.scrollHeight;
}