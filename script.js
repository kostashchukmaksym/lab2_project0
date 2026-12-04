const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
}

const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')

function updateCounts() {
  const checkboxes = list.querySelectorAll('.' + classNames.TODO_CHECKBOX)
  const unchecked = list.querySelectorAll('.' + classNames.TODO_CHECKBOX + ':not(:checked)')
  itemCountSpan.textContent = checkboxes.length
  uncheckedCountSpan.textContent = unchecked.length
}

function newTodo() {
  const text = prompt('Введіть завдання:')
  if (text === null || text.trim() === '') return

  const item = document.createElement('li')
  item.className = classNames.TODO_ITEM

  const checkbox = document.createElement('input')
  checkbox.type = 'checkbox'
  checkbox.className = classNames.TODO_CHECKBOX
  checkbox.addEventListener('change', updateCounts)

  const label = document.createElement('span')
  label.className = classNames.TODO_TEXT
  label.textContent = text.trim()

  const deleteButton = document.createElement('button')
  deleteButton.className = classNames.TODO_DELETE
  deleteButton.textContent = 'Видалити'
  deleteButton.addEventListener('click', () => {
    item.remove()
    updateCounts()
  })

  item.append(checkbox, label, deleteButton)
  list.appendChild(item)
  updateCounts()
}
