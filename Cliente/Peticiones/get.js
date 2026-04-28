import { request } from "../helper/fetch.js";

export const BuscarNombre = async (ident) =>{

    const user = await request("todos");
    
        
        // Se valida que el usuario este en la base de datos
        const usersExiste = user.find(u => Number(u.userId) === Number(ident));
        
        //Retornamo un valor booleano
        return usersExiste ? true:false;
}

export const obtenerTareasPorUsuario = async (idBusqueda) => {
    // JSON-Server filtra automáticamente usando esta URL
    const tareas = await request(`todos?userId=${idBusqueda}`);
    return tareas; 
};

export const obtenerIds = async () =>{

    const users = await request("todos");

    //esta parte del codigo me crea un nuevo array con solo los userid

    //.map me crea el objecto/array de solo userid
    //Set me quita todos los que estan repetidos es decir no se repite ninguna
    const idsUnicos = [...new Set(users.map(item => item.userId))];
        // Los ordenamos de menor a mayor
        //sort me ordenara los datos de menor a mayor
        return idsUnicos.sort((a, b) => a - b);

        // sort me organia los numeros asi ej: a:1 b:2 entonces pasa a revisar:
        // 1 - 2 = -1
        // eso me le indica al sort que uno va antes
        // si invirtieramos el a-b por b-a estaramos pidiendo al sort que lo organia de manera decresiente
        // 3, 2, 1
}