// Eventos del DOM - Clicks
const heading = document.querySelector('.heading')
const enlaces = document.querySelectorAll('.navegacion a')

// heading.addEventListener('dblclick', () => {
//     heading.textContent = 'Nuevo heading al hacer hover...'
// })

// heading.addEventListener('mouseleave', () => {
//     heading.textContent = 'Nuevo heading al quitar hover...'
// })

enlaces.forEach(enlace => {
    enlace.addEventListener('click', (e) => {
        e.preventDefault()

        e.target.textContent = 'Diste Click...'
    })
});