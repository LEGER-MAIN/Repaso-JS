// Optional chaining (?)
const alumno = {
    nombre: 'Juan',
    clase: 'Programación 1',
    aprobado: true,
    examenes: {
        examen1: 90
    }
}

console.log(alumno.examenes?.examen1)
console.log(alumno.calificaion?.calificaion1)
console.log(alumno.creditos?.creditos1)
console.log('Después de ALUMNO')

// Nullish coalescing operator (??)
const pagina = 10 ?? 1
const datos = null ?? 'Datos Usuario'
console.log(pagina)