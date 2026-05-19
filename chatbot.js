function initChatbot() {
    const chatbotHTML = `
        <!-- CHATBOT UI -->
        <div id="chatbot-toggle" onclick="toggleChat()" style="position:fixed; bottom:20px; right:20px; width:60px; height:60px; background:var(--primary); border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 10px 25px rgba(0,0,0,0.2); z-index:1000; font-size:1.5rem;">🤖</div>

        <div id="chatbot-window" style="display:none; position:fixed; bottom:90px; right:20px; width:350px; height:450px; background:var(--bg-card); border:1px solid var(--border); border-radius:var(--radius); box-shadow:0 10px 25px rgba(0,0,0,0.2); z-index:1000; flex-direction:column; overflow:hidden;">
            <div style="background:var(--primary); color:white; padding:1rem; font-weight:800; display:flex; justify-content:space-between; align-items:center;">
                <span>AI Travel Assistant</span>
                <span onclick="toggleChat()" style="cursor:pointer; font-size:1.2rem;">×</span>
            </div>
            <div id="chat-messages" style="flex:1; padding:1rem; overflow-y:auto; display:flex; flex-direction:column; gap:0.8rem; background:var(--bg-body);">
                <div style="background:var(--bg-card); padding:0.8rem; border-radius:10px; align-self:flex-start; max-width:80%; font-size:0.9rem; border:1px solid var(--border);">
                    Hi! I'm your AI guide. Ask me about Mysore, Coorg, Goa, or any other city!
                </div>
            </div>
            <div style="padding:1rem; border-top:1px solid var(--border); display:flex; gap:0.5rem; background:var(--bg-card);">
                <input type="text" id="chat-input" placeholder="Ask me anything..." style="flex:1; padding:0.6rem; border-radius:5px; border:1px solid var(--border); background:var(--bg-body); color:var(--text-main);">
                <button onclick="sendMessage()" style="background:var(--primary); color:white; padding:0.6rem 1rem; border-radius:5px;">Send</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatbotHTML);
}

function toggleChat() {
    const win = document.getElementById("chatbot-window");
    win.style.display = win.style.display === "none" ? "flex" : "none";
}

function sendMessage() {
    const input = document.getElementById("chat-input");
    const msg = input.value.trim().toLowerCase();
    if(!msg) return;

    appendMessage(input.value, "user");
    input.value = "";

    setTimeout(() => {
        let response = "I'm not sure about that. Try asking about Mysore, Coorg, Goa, or Jaipur!";
        if(msg.includes("mysore")) response = "Mysore is famous for the Mysore Palace and Chamundi Hills.";
        if(msg.includes("coorg")) response = "Coorg is great for coffee plantations and Abbey Falls.";
        if(msg.includes("goa")) response = "Goa is all about beaches and nightlife!";
        if(msg.includes("jaipur")) response = "The Pink City! Visit Amer Fort and Hawa Mahal.";
        if(msg.includes("hello") || msg.includes("hi")) response = "Hello! How can I help you plan your trip today?";
        if(msg.includes("budget")) response = "You can use our Trip Planner to get a real-time budget estimate!";

        appendMessage(response, "bot");
    }, 600);
}

function appendMessage(text, side) {
    const chat = document.getElementById("chat-messages");
    if(!chat) return;
    const div = document.createElement("div");
    div.style.padding = "0.8rem";
    div.style.borderRadius = "10px";
    div.style.maxWidth = "80%";
    div.style.fontSize = "0.9rem";
    div.style.border = "1px solid var(--border)";
    
    if(side === "bot") {
        div.style.background = "var(--bg-card)";
        div.style.alignSelf = "flex-start";
    } else {
        div.style.background = "var(--primary)";
        div.style.color = "white";
        div.style.alignSelf = "flex-end";
    }
    div.innerText = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

initChatbot();
document.getElementById("chat-input").addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});
