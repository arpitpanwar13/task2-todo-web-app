const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');

  // Create circle element
  const circle = document.createElement('span');
  circle.className = 'circle';

  // Create text node
  const textNode = document.createTextNode(taskText);

  // Toggle completed on li click
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });


  // Task text inside span
  const taskSpan = document.createElement('span');
  taskSpan.className = 'task-text';
  taskSpan.textContent = taskText;

  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.style.marginLeft = '200px';
  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent toggle
    li.remove();
  });

  // Append elements
  li.appendChild(circle);
  li.appendChild(textNode);
  li.appendChild(removeBtn);
  taskList.appendChild(li);
  taskInput.value = '';
});
