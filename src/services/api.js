// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Conexion con JSONPlaceholder
// ==========================================

const API_URL = "https://jsonplaceholder.typicode.com";


// FUNCION GENERAL PARA CONECTARNOS A LA API

async function request(endpoint, method = "GET", data) {

    const options = {
        method: method
    };

    if (data !== undefined) {
        options.headers = {
            "Content-Type": "application/json"
        };

        options.body = JSON.stringify(data);
    }

    const response = await fetch(
        `${API_URL}${endpoint}`,
        options
    );

    if (!response.ok) {
        throw new Error(
            `Error en la API: ${response.status}`
        );
    }

    if (response.status === 204) {
        return null;
    }

    return await response.json();
}


// ==========================================
// ADMINISTRACION DE USUARIOS
// ==========================================


// GET - Obtener todos los usuarios

export async function getUsers() {
    return await request("/users");
}


// GET - Obtener un usuario por ID

export async function getUserById(id) {
    return await request(`/users/${id}`);
}


// POST - Crear un usuario

export async function createUser(user) {
    return await request(
        "/users",
        "POST",
        user
    );
}


// PUT - Editar un usuario

export async function updateUser(id, user) {
    return await request(
        `/users/${id}`,
        "PUT",
        user
    );
}


// DELETE - Eliminar un usuario

export async function deleteUser(id) {
    return await request(
        `/users/${id}`,
        "DELETE"
    );
}


// ==========================================
// ADMINISTRACION DE PUBLICACIONES
// ==========================================


// GET - Obtener todas las publicaciones

export async function getPosts() {
    return await request("/posts");
}


// GET - Obtener publicaciones de un usuario

export async function getPostsByUser(id) {
    return await request(`/posts?userId=${id}`);
}


// GET - Obtener una publicacion por ID

export async function getPostById(id) {
    return await request(`/posts/${id}`);
}


// POST - Crear una publicacion

export async function createPost(post) {
    return await request(
        "/posts",
        "POST",
        post
    );
}


// PUT - Editar una publicacion

export async function updatePost(id, post) {
    return await request(
        `/posts/${id}`,
        "PUT",
        post
    );
}


// DELETE - Eliminar una publicacion

export async function deletePost(id) {
    return await request(
        `/posts/${id}`,
        "DELETE"
    );
}