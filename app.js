console.log("jay shree ram..");

let promInput = document.querySelector(".prom-input");
let chatContainer = document.querySelector(".chat-container");

const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyA3RqjDDZcf14v_VlM8fp2tKckoX1cNqWM";
//AIzaSyBc4Tyxw75u690nOdLKi8qWU-rrRA5B5u4


let user = {
    data: null
};

// Function to generate AI response
async function generateResponse(AIChatBot) {
    let text = AIChatBot.querySelector(".AI-chat-area");  // Correctly select the AI chat area inside the bubble

    let requestOption = {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            "contents": [{
                "parts": [{ "text": user.data }]
            }]
        })
    };

    try {
        let response = await fetch(API_URL, requestOption);
        let datas = await response.json();  // Parse the response into JSON

        let apiResponse = datas.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1").trim();
        console.log("AI Response: ", apiResponse);  // Log AI response for debugging

        // Create a new div element for the AI response
        let responseDiv = document.createElement("div");
        responseDiv.classList.add("AI-chat-message");  // Optional: Add a class for styling
        responseDiv.innerHTML = apiResponse;  // Set the AI response text inside the div

        // Append the newly created div to the AI chat area
        text.appendChild(responseDiv);
      
    } catch (error) {
        console.log(error);  // Log any error that occurs during the API request
    }
}

// Function to create and return a new chat bubble
function createChateBote(html, classes) {
    let div = document.createElement("div");
    div.innerHTML = html;
    div.classList.add(classes);
    return div;
}

// Function to handle user input and display both user and AI responses
function handelChatResponse(msg) {
    user.data = msg;
    let html = `
        <img src="img/userImage.png" width="80rem" id="userImage">
        <div class="user-chat-area">${user.data}</div>
    `;

    let userChatBot = createChateBote(html, "chat-user-box");
    chatContainer.appendChild(userChatBot);

    // Simulate AI response after a short delay
    setTimeout(() => {
        let html = `
            <img src="img/AI_maga.jpg" width="80rem" id="AIImage">
            <div class="AI-chat-area"> </div>
        `;
        let AIChatBot = createChateBote(html, "chatbot-box");
        chatContainer.appendChild(AIChatBot);

        // Generate AI response after appending the AIChatBot
        generateResponse(AIChatBot);
    }, 700);
}

// Event listener for "Enter" key press
promInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && promInput.value.trim() !== "") {
        console.log("User Input: ", promInput.value);  // Log user input for debugging

        handelChatResponse(promInput.value);  // Call the function to handle user message
        promInput.value = "";  // Clear input field after sending message
    } else if (e.key === "Enter") {
        console.log("Input is empty!");  // Debug log to check if empty input is being prevented
    }
});
