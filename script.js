async function send() {
    const input = document.getElementById("input");
    const chat = document.getElementById("chat");

    const userText = input.value;
    if (!userText) return;

    chat.innerHTML += `<p><b>Kamu:</b> ${userText}</p>`;
    input.value = "";

    const res = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({message: userText})
    });

    const data = await res.json();
    chat.innerHTML += `
        <div class="ai">
            <b>Gemini:</b>
            <pre>${data.reply}</pre>
        </div>
    `;
    chat.scrollTop = chat.scrollHeight;
}