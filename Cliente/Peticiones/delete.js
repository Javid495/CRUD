import { requestDelete } from "../helper/fetch.js";

export const eliminarTareaPorId = async (idTarea) => {
    // La URL será algo como: todos/15
    return await requestDelete(`todos/${idTarea}`);
};