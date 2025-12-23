document.addEventListener("DOMContentLoaded", () => {
  const signupForm = document.getElementById("signupForm");
  const errorMessage = document.getElementById("errorMessage");

  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      try {
        const formData = new FormData(signupForm);

        const password = formData.get("password");
        const confirmPassword = formData.get("confirmPassword");

        if (password !== confirmPassword) {
          throw new Error("Passwords do not match");
        }

        const userData = {
          name: formData.get("name"),        // 🔴 backend expects "name"
          email: formData.get("email"),
          password: password
        };

        const response = await fetch(
          "http://localhost:5000/api/auth/signup",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
          }
        );

        if (!response.ok) {
          throw new Error("Signup failed");
        }

        const message = await response.text();
        console.log(message); // "Signup success"

        // ✅ redirect after signup
        window.location.href = "login.html";

      } catch (error) {
        if (errorMessage) {
          errorMessage.textContent =
            error.message || "Signup failed. Please try again.";
          errorMessage.style.display = "block";
        }
      }
    });
  }
});
