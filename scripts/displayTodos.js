export function displayTodos(data) {
    let container = document.getElementById("todos");
    container.innerHTML = "";

    data.forEach(todo => {
        const div = document.createElement("div");
        div.style = "padding:10px; border:1px solid #ccc; margin:5px;";
        div.innerHTML = `
            <h3>${todo.title}</h3>
            <p>Status: ${todo.completed ? "Completed" : "Pending"}</p>
        `;
        container.appendChild(div);
    });
}
