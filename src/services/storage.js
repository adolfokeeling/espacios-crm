// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Almacenamiento local de datos
// ==========================================


// CLAVES DE ALMACENAMIENTO

const USERS_KEY = "espacios_users";
const POSTS_KEY = "espacios_posts";


// ==========================================
// FUNCIONES GENERALES
// ==========================================


// Recuperar informacion del navegador

function readStorage(key) {

    const data = localStorage.getItem(key);

    if (data === null) {
        return null;
    }

    try {
        return JSON.parse(data);
    } catch {
        return null;
    }

}


// Guardar informacion en el navegador

function writeStorage(key, data) {

    localStorage.setItem(
        key,
        JSON.stringify(data)
    );

}


// Generar un identificador unico

export function generateId() {

    return crypto.randomUUID();

}


// ==========================================
// ALMACENAMIENTO DE USUARIOS
// ==========================================


// Recuperar usuarios guardados

export function getStoredUsers() {

    return readStorage(USERS_KEY);

}


// Guardar usuarios

export function saveUsers(users) {

    writeStorage(USERS_KEY, users);

}


// ==========================================
// ALMACENAMIENTO DE PUBLICACIONES
// ==========================================


// Recuperar publicaciones guardadas

export function getStoredPosts() {

    return readStorage(POSTS_KEY);

}


// Guardar publicaciones

export function savePosts(posts) {

    writeStorage(POSTS_KEY, posts);

}


// ==========================================
// RESTABLECER DATOS DEL PROYECTO
// ==========================================


// Eliminar usuarios y publicaciones locales

export function resetStorage() {

    localStorage.removeItem(USERS_KEY);

    localStorage.removeItem(POSTS_KEY);

}