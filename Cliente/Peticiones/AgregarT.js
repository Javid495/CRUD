import { crearTarea } from "../helper/fetch.js";



export const agregarNuevaTarea = async (idDelUsuario, tituloTarea, idTarea) => {
    // Aquí procesamos: Validamos o transformamos antes de mandar
    if (!tituloTarea.trim()) return { error: "El título está vacío" };

    idTarea += 1;
    

    const nuevaTarea = {
        userId: Number(idDelUsuario),
        title: tituloTarea,
        completed: false
    };

    // Llamamos al helper
    const respuesta = await crearTarea("todos", nuevaTarea);
    
    // Retornamos la respuesta procesada
    return respuesta;
};

