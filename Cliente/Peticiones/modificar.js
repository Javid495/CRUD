import { requestPatch } from "../helper/fetch.js";

export const modificarTituloTarea = async (idTarea, nuevoTitulo) => {
    
    // Verificamos que el campo no esta vacio ni tenga espacios
    if (!nuevoTitulo.trim()) return { error: "El título no puede estar vacío" };

    // Solo enviamos el campo que queremos cambiar
    const datosModificados = {
        title: nuevoTitulo
    };

    // La URL debe apuntar a la tarea específica: todos/5
    return await requestPatch(`todos/${idTarea}`, datosModificados);
};