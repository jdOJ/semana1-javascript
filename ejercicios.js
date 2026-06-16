const tareas = [
    {id: 1, titulo: 'Aprender React', completada: false},
    {id: 2, titulo: "Hacer ejercicios", completada: true},
    {id: 3, titulo: "Leer 20 minutos", completada: false},
    {id: 4, titulo: "Practicar git", completada: true},
]
const pendientes = tareas.filter(tarea=> !tarea.completada);
const titulos = pendientes.map(tarea => tarea.titulo);
console.log(titulos);