const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

console.log(input, addBtn, taskList);

addBtn.addEventListener('click', addTask);

function addTask() {
    const taskText = input.value.trim();

    if (taskText == '') {
        alert('Tulis dulu tugasnya')
        return;
    }

    const li =document.createElement('li');
    li.textContent = taskText;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '❌';
    deleteBtn.classList.add('delete-btn');

    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    li.appendChild(span);
    li.appendChild(deleteBtn)
    taskList.appendChild(li);

    input.value = '';
}
