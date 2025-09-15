// async function fetchdata (){


    
// let response = await fetch ('https://jsonplaceholder.typicode.com/users')
// let data = await response.json()
// console.log(data)}

// const URL = "https://jsonplaceholder.typicode.com/users/"
// async function fetchdata () {
//     try{
//         const res = await fetch(URL)
//         const data = await res.json ()
//         let newData = data.map((x)=>x.name)
//         console.log(newData)
//     } catch (error){
//         console.log(error)
//     }
// }
// fetchdata()
const urls = [
    'https://jsonplaceholder.typicode.com/todos/1',
    'https://jsonplaceholder.typicode.com/todos/2',
    'https://jsonplaceholder.typicode.com/todos/3'
]
async function seq (){
    console.time('seq')
    for (const u of urls) await (await fetch(u)).json()
    console.timeEnd('seq')
}
async function parallel(){
    console.time('par')
    await Promise.all(urls.map(u =>  fetch(u).then(r => r.json())))
    console.timeEnd('par')
}
seq().then(parallel)