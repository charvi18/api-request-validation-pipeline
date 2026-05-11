"use strict";
async function sendRequest() {
    const userInput = document.getElementById("user");
    const roleInput = document.getElementById("role");
    const authInput = document.getElementById("auth");
    const countInput = document.getElementById("count");
    const output = document.getElementById("output");
    // DOM check
    if (!userInput || !roleInput || !authInput || !countInput || !output) {
        alert("UI elements missing");
        return;
    }
    // values
    const user = userInput.value.trim();
    if (!/^[a-zA-Z ]+$/.test(user)) {
        alert("enter valid username");
        output.innerText = "";
        return;
    }
    const role = roleInput.value;
    const auth = authInput.value.toLowerCase() === "true";
    const count = Number(countInput.value);
    // show loading
    output.innerText = "Loading...";
    // validation
    if (!user || !role || !authInput.value || !countInput.value) {
        alert("All fields are required");
        output.innerText = "";
        return;
    }
    if (isNaN(count) || count < 0) {
        alert("Invalid request count");
        output.innerText = "";
        return;
    }
    const request = {
        user,
        authenticated: auth,
        role,
        requestCount: count,
        payload: {}
    };
    try {
        const res = await fetch("http://localhost:3000/api/request", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(request)
        });
        const data = await res.json();
        if (data.success) {
            output.innerText = JSON.stringify(data, null, 2);
        }
        else {
            output.innerText = JSON.stringify(data, null, 2);
        }
    }
    catch (err) {
        console.error("Request failed:", err);
        output.innerText = "❌ Server error / request failed";
    }
}
