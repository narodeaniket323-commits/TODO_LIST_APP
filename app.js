const inputTodoBtn = document.getElementById("inputTodoBtn")
const inputTag = document.getElementById("todoInput")
const todoListUl = document.getElementById("todoList")
const remaining = document.getElementById("remaining-count")
const clearCompletedBtn = document.getElementById("clearCompletedBtn")

let todoText;
let todos = [];
let todosString = localStorage.getItem("todos")
if (todosString) {
    todos = JSON.parse(todosString);
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
}
const populateTodos = () => {
    let string = "";

    for (const todo of todos) {
        string += ` <li id=${todo.id} class="todo-item ${todo.isCompleted ? "completed" : ""}">
                    <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""}>
                    <span class="todo-text">${todo.title}</span>
                    <button class="delete-btn">×</button>
                </li>`

    }
    todoListUl.innerHTML = string

    const todoCheckedboxs = document.querySelectorAll(".todo-checkbox")

    todoCheckedboxs.forEach(element => {
        element.addEventListener("click", (e) => {
            if (e.target.checked) {
                element.parentNode.classList.add("completed")
                console.log(element.parentNode.id)

                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: true }
                    } else {
                        return todo
                    }
                })

                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            } else {
                element.parentNode.classList.remove("completed")

                todos = todos.map(todo => {
                    if ("todo-" + todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    } else {
                        return todo
                    }
                })

                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
        })
    });



    clearCompletedBtn.addEventListener("click", () => {
        todos = todos.filter((todos) => todos.isCompleted == false)
        populateTodos()
        localStorage.setItem("todos", JSON.stringify(todos))
    })



    let deleteBtns = document.querySelectorAll(".delete-btn")

    deleteBtns.forEach((element) => {

        element.addEventListener("click", (e) => {
            const confirmation = confirm("Do you want to delete this todo")
            if (confirmation) {
                todos = todos.filter((todo) => {
                    return (todo.id) !== (e.target.parentNode.id)
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
                populateTodos()

            }
        })
    })

}

inputTodoBtn.addEventListener("click", () => {
    todoText = inputTag.value

    if (todoText.trim().length < 4) {
        alert("You cannot add a todo that small!")
        return
    }
    console.log(todoText)
    inputTag.value = ""
    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos()
})

populateTodos()


const filterButtons = document.querySelectorAll(".filter-Btn");

filterButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        filterButtons.forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        const filter = e.target.dataset.filter;
        let filteredTodos = todos;
        if (filter === "Active") {
            filteredTodos = todos.filter(todo => todo.isCompleted === false);
        } else if (filter === "completed") {
            filteredTodos = todos.filter(todo => todo.isCompleted === true);
        }

        displayFilteredTodos(filteredTodos);
    });
});

function displayFilteredTodos(list) {
    let string = "";

    for (const todo of list) {
        string += `
        <li id=${todo.id} class="todo-item ${todo.isCompleted ? "completed" : ""}">
            <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "checked" : ""}>
            <span class="todo-text">${todo.title}</span>
            <button class="delete-btn">×</button>
        </li>`;
    }

    todoListUl.innerHTML = string;
    updateEventListeners();
}

function updateEventListeners() {

    const todoCheckboxes = document.querySelectorAll(".todo-checkbox");
    todoCheckboxes.forEach(element => {
        element.addEventListener("click", (e) => {

            todos = todos.map(todo => {
                if (todo.id == element.parentNode.id) {
                    return { ...todo, isCompleted: e.target.checked };
                }
                return todo;
            });
            localStorage.setItem("todos", JSON.stringify(todos));
            remaining.innerHTML = todos.filter(item => !item.isCompleted).length;
            populateTodos();
        });
    });

    const deleteBtns = document.querySelectorAll(".delete-btn");
    deleteBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const confirmation = confirm("Do you want to delete this todo?");
            if (confirmation) {
                todos = todos.filter(todo => todo.id !== e.target.parentNode.id);
                localStorage.setItem("todos", JSON.stringify(todos));
                populateTodos();
            }
        });
    });
}


