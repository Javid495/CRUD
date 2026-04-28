export const request = async (url) => {
    const solicitud = await fetch(`http://localhost:3000/${url}`);
    const data = await solicitud.json();
    return data;
};

// En tu archivo de peticiones/fetch.js

//metodo post
export const crearTarea = async (link, nuevaTarea) => {
    const solicitud = await fetch(`http://localhost:3000/${link}`, {
        method: 'POST', // Especificamos que vamos a enviar datos
        headers: {
            'Content-Type': 'application/json' // Le decimos al servidor que enviamos un JSON
        },
        body: JSON.stringify(nuevaTarea) // Convertimos el objeto JS a texto JSON
    });
    const data = await solicitud.json();
    return data;
};

//metodo patch

export const requestPatch = async (endpoint, objeto) => {
    const solicitud = await fetch(`http://localhost:3000/${endpoint}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(objeto)
    });
    return await solicitud.json();
};

export const requestDelete = async (endpoint) => {
    const solicitud = await fetch(`http://localhost:3000/${endpoint}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    });
    return await solicitud.json();
};