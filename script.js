let input = document.getElementById('commentInput');
let button = document.getElementById('addComment');
let list = document.getElementById('commentsList');

button.addEventListener('click', function () {
  let commentText = input.value.trim();

  if (commentText !== '') {
    let li = document.createElement('li');

    let date = new Date().toLocaleString();

    let textSpan = document.createElement('span');
    textSpan.textContent = `${commentText} (${date})`;

    let deleteButton = document.createElement('button');
    deleteButton.textContent = 'Eliminar';

    deleteButton.addEventListener('click', function () {
      list.removeChild(li);
    });

    li.appendChild(textSpan);
    li.appendChild(deleteButton);
    list.appendChild(li);

    input.value = '';
  }
});
