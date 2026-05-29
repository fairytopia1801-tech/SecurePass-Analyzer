function checkPassword() {

    let password = document.getElementById("password").value;

    let score = 0;

    let tips = [];

    if (password.length >= 8) {
        score++;
    } else {
        tips.push("Use at least 8 characters");
    }

    if (/[A-Z]/.test(password)) {
        score++;
    } else {
        tips.push("Add uppercase letters");
    }

    if (/[0-9]/.test(password)) {
        score++;
    } else {
        tips.push("Add numbers");
    }

    if (/[!@#$%^&*]/.test(password)) {
        score++;
    } else {
        tips.push("Add special symbols");
    }

    let result = document.getElementById("result");

    let bar = document.getElementById("strength-bar");

    if (score === 4) {

        result.innerHTML = "✅ Strong Password";
        result.style.color = "lightgreen";

        bar.style.width = "100%";
        bar.style.backgroundColor = "lightgreen";

    } else if (score >= 2) {

        result.innerHTML = "⚠️ Medium Password";
        result.style.color = "orange";

        bar.style.width = "60%";
        bar.style.backgroundColor = "orange";

    } else {

        result.innerHTML = "❌ Weak Password";
        result.style.color = "red";

        bar.style.width = "30%";
        bar.style.backgroundColor = "red";
    }

    let tipsList = document.getElementById("tips");

    tipsList.innerHTML = "";

    for (let i = 0; i < tips.length; i++) {

        let li = document.createElement("li");

        li.textContent = tips[i];

        tipsList.appendChild(li);
    }
}

function togglePassword() {

    let passwordField = document.getElementById("password");

    if (passwordField.type === "password") {
        passwordField.type = "text";
    } else {
        passwordField.type = "password";
    }
}