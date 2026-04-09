import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  const taskInput = document.getElementById('task-input');
  
  // BUG: Trying to find 'add-btn', but HTML has 'ad-btn'
  const addButton = document.getElementById('add-btn');
  const taskList = document.getElementById('task-list');

  // If addButton is null, this might not throw immediately, 
  // but it will fail when setting onclick or addEventListener
  addButton.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (!text) return;

    const li = document.createElement('li');
    li.textContent = text;
    
    // Add a delete button to the task
    const delBtn = document.createElement('button');
    delBtn.textContent = 'x';
    delBtn.className = 'delete';
    delBtn.onclick = () => {
      li.remove();
    };

    li.appendChild(delBtn);
    taskList.appendChild(li);
    
    taskInput.value = '';
  });
});
