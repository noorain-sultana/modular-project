import { navbar } from "../components/navbar.js";
import { footer } from "../components/footer.js";

document.getElementById("navbar").innerHTML = navbar();
document.getElementById("footer").innerHTML = footer();

document.getElementById("login-btn").addEventListener("click", () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!storedUser) {
        alert("No user found. Please signup first.");
        return;
    }

    if (storedUser.email === email && storedUser.password === password) {
        localStorage.setItem("isLoggedIn", "true");
        alert("Login successful!");
        window.location.href = "todos.html";
    } else {
        alert("Invalid credentials");
    }
});
