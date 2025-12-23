document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            try {
                const formData = new FormData(loginForm);
                const credentials = {
                    email: formData.get('email'),
                    password: formData.get('password')
                };

                const response = await fetch("http://localhost:5000/api/auth/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(credentials)
                });

                if (!response.ok) {
                    throw new Error("Invalid email or password");
                }

                const data = await response.json();

                // ✅ Store token
                localStorage.setItem("token", data.token);

                // ✅ Optional: store user info
                if (data.user) {
                    localStorage.setItem("user", JSON.stringify(data.user));
                }

                // ✅ Redirect after login
                window.location.href = "menu.html";

            } catch (error) {
                if (errorMessage) {
                    errorMessage.textContent = error.message || "Login failed";
                    errorMessage.style.display = "block";
                }
            }
        });
    }
});
