let tasks = JSON.parse(localStorage.getItem('tasks')) || [];



function renderTasks() {
  const taskList = document.querySelector('.js-task-list');
  taskList.innerHTML = '';
  tasks.forEach((task) => {
    taskList.innerHTML += `
      <p>${task.itemName}</p>
      <p>${task.date}</p>
      <button class="js-delete-task-button">Delete</button>
    `;
  });



  const deleteButton = document.querySelectorAll('.js-delete-task-button');
deleteButton.forEach((button, index) => {
  button.addEventListener('click', () => {
    tasks.splice(index, 1);
    renderTasks();
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
);
});

}

renderTasks();


function addTask(){
document.querySelector('.js-add-task-button').addEventListener('click', () => {
  const inputElement = document.querySelector('.js-task-input');
  const dateElement = document.querySelector('.js-date-input');



  const inputText = inputElement.value;
  const dateText = dateElement.value;

  if (inputText.trim() === '') return;

  const newTask = {
    itemName: inputText,
    date: dateText,
  };

  tasks.push(newTask);


  localStorage.setItem('tasks', JSON.stringify(tasks));

  renderTasks();

  inputElement.value = '';
  dateElement.value = '';
});
}

addTask();


document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    document.querySelector('.js-add-task-button').click();
  }
});
 






















