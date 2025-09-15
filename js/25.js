// Fetch API con Promises
const url = 'https://jsonplaceholder.typicode.com/comments';

// DOM Elements
const container = document.querySelector('.comments-container');

fetch(url)
  .then((response) => {
    if (response.ok) {
      return response.json();
    }
    throw new Error('Went wrong');
  })
  .then((data) => {
    const amountElements = data.length;

    for (let i = 0; i < amountElements; i++) {
      const element = document.createElement('DIV');
      element.classList.add('comment');

      // Añadimos contenido: por ejemplo el email y el comentario
      element.innerHTML = `
        <h4>${data[i].email}</h4>
        <hr />
        <p>${data[i].body}</p>
      `;

      container.appendChild(element);
    }
  })
  .catch((error) => console.error(error));
