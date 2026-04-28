import { BuscarNombre, obtenerIds, agregarNuevaTarea, obtenerTareasPorUsuario, modificarTituloTarea, eliminarTareaPorId } from "./Peticiones/index.js";



//para mostrar los ids
const ids = document.querySelector(".id__disponibles")

// Tomo los datos del para buscar un id especifico
const formId = document.querySelector(".formulario__buscar");
const idUser = document.querySelector(".id");

const mostrar = document.querySelector(".modificar")

// botones para modificacion y eliminacion de datos de las tareas:
const btnAgregar = document.querySelector(".agregar__tareas");
const btnModificar = document.querySelector(".modificar__tareas");
const btnEliminar = document.querySelector(".eliminar__tareas");

// input de la tarea
const agregarTaks = document.querySelector(".Agregar__tarea");

// datos para modificar una tarea en especifico
const Idmodificar = document.querySelector(".Modificacion__tareaid");
const modificacion = document.querySelector(".Modificacion__tarea");

// contenedor o input para eliminar la tarea
const eliminar = document.querySelector(".eliminacion__tarea");



//Contenedor para mostrar las tareas
const mostrarTareas = document.querySelector(".contenedor__tareas");

let idTarea = 200;

document.addEventListener("DOMContentLoaded", async function(e){

    const todosId = await obtenerIds();

    todosId.forEach(userid =>{

        const elementlist = document.createElement("li");
        elementlist.textContent = `Ususario id: ${userid}`
        
        ids.appendChild(elementlist);

    })

})

formId.addEventListener("submit", async function(a) {

    a.preventDefault();

    // Limipiamos el contedor de tareas
    mostrarTareas.innerHTML = "";

    const result = await BuscarNombre(idUser.value);
    const obtenerTares = await obtenerTareasPorUsuario(idUser.value);

    if (result){
        alert("se encontor el id");
        obtenerTares.forEach(tareas => {
    
            const contTaks = document.createElement("div");
    
            contTaks.innerHTML = `
                    <p class="tarea${tareas.id}"><strong>ID Tarea:</strong> ${tareas.id}</p>
                    <p><strong>Título:</strong> ${tareas.title}</p>
                    <p><strong>Estado:</strong> ${tareas.completed ? "Completada" : "Pendiente"}</p>
                    <hr>
            `
            mostrarTareas.appendChild(contTaks);
        })
    }
    else{
        alert ("no se encontro el id")
    }

    mostrar.classList.add("activo")



})


btnAgregar.addEventListener("click", async function (e) {
    
    e.preventDefault();

    const result = await agregarNuevaTarea(idUser.value, agregarTaks.value, idTarea);

    if (result){
        alert("la tarea se añadio con exito");
    }
    else{
        alert("se presento un error al añadir la tarea")
    }
})

btnModificar.addEventListener("click", async function (i) {

    i.preventDefault();

    const idT = Idmodificar.value;
    const nuevoTexto = modificacion.value;

    // verifica si lo campos estan vacios
    if (!idT || !nuevoTexto) {
        alert("Por favor, ingresa el ID de la tarea y el nuevo título");
        return;
    }

    //hace la peticion al patch
    const resultado = await modificarTituloTarea(idT, nuevoTexto);


    if (resultado && resultado.id) {
        alert(`Tarea ${idT} modificada con éxito`);
        
        // // Buscamos el elemento en el contenedor de tareas y actualizamos su texto
        // // Si se implemento una clase facil de hallar entonces podemos actualizar la tarea si recargar
        // const tareaVisual = document.querySelector(`.tarea${idT}`); 
        // if (tareaVisual) {
        //     tareaVisual.querySelector(".titulo-texto").textContent = resultado.title;
        // }
        
        // inputIdTarea.value = "";
        // inputNuevoTitulo.value = "";

    } else {
        alert("No se pudo modificar. Verifica que el ID de la tarea sea correcto.");
    }
    
})

btnEliminar.addEventListener("click", async function (o){

    o.preventDefault();

    const eliminarTarea = eliminar.value;

    if (!eliminarTarea) {
        alert("Por favor, ingresa el ID de la tarea que deseas eliminar");
        return;
    }

    // Confirmación opcional para evitar errores
    if (!confirm(`¿Estás seguro de que quieres eliminar la tarea con ID ${eliminarTarea}?`)) return;

    const resultado = await eliminarTareaPorId(eliminarTarea);

    // JSON-Server suele devolver un objeto vacío {} tras un DELETE exitoso
    if (resultado) {
        alert(`Tarea ${idT} eliminada correctamente`);

        // --- ACTUALIZACIÓN DEL DOM (Eliminar el elemento visual) ---
        // const tareaVisual = document.querySelector(`.tarea${eliminarTarea}`);
        // if (tareaVisual) {
        //     tareaVisual.remove(); // Esto quita el elemento del HTML sin recargar
        // }
        
        // inputIdEliminar.value = "";

    } else {
        alert("No se pudo eliminar la tarea. Verifica el ID.");
    }

})





