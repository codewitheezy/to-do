let todoList= JSON.parse(localStorage.getItem('todoList')) || [{
    name: 'Watch youtube',
    isCompleted: false
}]

const todoInput= document.querySelector('.js-todo-input')
renderTodoList()
function renderTodoList() {
    let itemCount=0
    let todoListHTML=``

    todoList.forEach((todoObject) => {
        const name= todoObject.name
        let html= `
            <li class="${todoObject.isCompleted ? 'completed' : ''}">
                <span class="circle"></span>
                <div>
                    <span class="task-text">${name}</span>
                    <button class="js-delete-btn">Delete</button>
                </div>
            </li>
        `

        if(todoObject.isCompleted===false) {
            itemCount+=1
        }
        todoListHTML+=html
    })
    document.querySelector('.js-todo-list').innerHTML= todoListHTML
    document.querySelector('.js-item-count').innerHTML=`${itemCount} total Items`

    document.querySelectorAll('.circle').forEach((circle, index) => {
        circle.addEventListener('click', () => {
            if(todoList[index].isCompleted===true) {
                todoList[index].isCompleted=false
            } else {
                todoList[index].isCompleted= true
                itemCount-=1
            }  

            renderTodoList()
        })
    })
    document.querySelectorAll('.js-delete-btn').forEach((deleteBtn, index) => {
        deleteBtn.addEventListener('click', () => {
            todoList.splice(index, 1)

            renderTodoList()
        })
    })

    localStorage.setItem('todoList', JSON.stringify(todoList))
}

function deleteAll() {
    const deleteAllBtn= document.querySelector('.js-delete-all')
    deleteAllBtn.addEventListener('click', () => {
        todoList.splice(0, todoList.length)

        renderTodoList()
    })
}
const addBtn= document.querySelector('.js-add-btn')
addBtn.addEventListener('click', () => {
    addTodo()
})
function addTodo() {
        const name= todoInput.value.trim()
        if(name!=='') {
            todoList.push({name, isCompleted: false})

            renderTodoList()
            todoInput.value= ''
        }
}

todoInput.addEventListener('keydown', (event) => {
    if(event.key==='Enter' && todoInput.value!=='') {
        addTodo()
    }
})


addTodo()
deleteAll()
