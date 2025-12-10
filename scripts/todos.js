import { navbar } from "../components/navbar.js";
import { footer } from "../components/footer.js";
import { displayTodos } from "./displayTodos.js";

document.getElementById("navbar").innerHTML = navbar();
document.getElementById("footer").innerHTML = footer();

// AUTH CHECK
if (localStorage.getItem("isLoggedIn") !== "true") {
    alert("Please login first!");
    window.location.href = "login.html";
}

// FETCH TODOS
async function fetchTodos() {
    try {
        let res = await fetch("https://jsonplaceholder.typicode.com/todos");
        let data = await res.json();
        displayTodos(data);
    } catch (error) {
        console.log("Error fetching todos:", error);
    }
}

fetchTodos();
