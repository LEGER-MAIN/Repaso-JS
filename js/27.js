// Performance y Multiple Async Await
const url = 'https://jsonplaceholder.typicode.com/comments'
const url2 = 'https://jsonplaceholder.typicode.com/todos'
const url3 = 'https://jsonplaceholder.typicode.com/photos'

const consultarAPI = async () => {
    try {
        const start = performance.now()

        const response = await fetch(url)
        if(!response.ok) {
            throw new Error('Hubo un Error...')
        }
        const data = await response.json()
        console.log(data)

        const response2 = await fetch(url2)
        if(!response2.ok) {
            throw new Error('Hubo un Error...')
        }
        const data2 = await response2.json()
        console.log(data)

        const response3 = await fetch(url3)
        if(!response.ok) {
            throw new Error('Hubo un Error...')
        }
        const data3 = await response3.json()
        console.log(data)

        const end = performance.now()

        console.log(`El resultado de la primer función es: ${end - start} ms`)
    } catch (error) {
        console.log(error)
    }
}

consultarAPI()

const consultarAPI2 = async () => {
    try {
        const start = performance.now()

        const [response, response2, response3] = await Promise.all([fetch(url), fetch(url2), fetch(url3)])

        const [data, data2, data3] = await Promise.all([response.json(), response2.json(), response3.json()])

        console.log(data)
        console.log(data2)
        console.log(data3)

        const end = performance.now()

        console.log(`El resultado de la segunda función es: ${end - start} ms`)
    } catch (error) {
        console.log(error)
    }
}

consultarAPI2()

const consultarAPI3 = async () => {
    try {
        const start = performance.now()

        const [response, response2, response3] = await Promise.all([fetch(url), fetch(url2), fetch(url3)])

        const [data, data2, data3] = await Promise.all([response.json(), response2.json(), response3.json()])

        console.log(data, data2, data3)

        const end = performance.now()
        console.log(`El resultado de la TERCERA función es: ${end - start} ms`)
    } catch (error) {
        console.log(error)
    }
}

consultarAPI3()

const consultarAPI4 = async () => {
    try {
        const start = performance.now()
        
        const response = await fetch(url)

        const data = await response.json()

        const end = performance.now()

        console.log(`El resultado de la CUARTA función es: ${end - start} ms`)

        console.log(data)
    } catch (error) {
        console.log(data)
    }
}

consultarAPI4()



// 1) Crea la funcion asincrona
// 2) Bajo un try crea la variable response que hace el fetch
// 3) Tira la excepcion en caso de url mal escrita
// 4) Guarda en data el resultado del fetch y muestra en consola
// 5) En caso de que todo lo anterior de error atrapalo en un catch