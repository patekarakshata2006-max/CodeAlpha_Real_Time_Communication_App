
// Connectly - Local Demo Authentication

document.addEventListener("DOMContentLoaded", () => {

    const registerForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");

    // Register
    if (registerForm) {
        registerForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim().toLowerCase();
            const password = document.getElementById("password").value;

            const users = JSON.parse(localStorage.getItem("connectlyUsers")) || [];

            const existingUser = users.find(user => user.email === email);

            if (existingUser) {
                alert("An account with this email already exists.");
                return;
            }

            users.push({ name, email, password });

            localStorage.setItem("connectlyUsers", JSON.stringify(users));

            alert("Account created successfully!");

            window.location.href = "login.html";
        });
    }

    // Login
    if (loginForm) {
        loginForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const email = document.getElementById("email").value.trim().toLowerCase();
            const password = document.getElementById("password").value;

            const users = JSON.parse(localStorage.getItem("connectlyUsers")) || [];

            const user = users.find(
                account => account.email === email && account.password === password
            );

            if (!user) {
                alert("Invalid email or password.");
                return;
            }

            localStorage.setItem("connectlyCurrentUser", JSON.stringify({
                name: user.name,
                email: user.email
            }));

            window.location.href = "dashboard.html";
        });
    }

});
