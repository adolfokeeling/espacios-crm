// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Almacenamiento de fotografias
// ==========================================

const DB_NAME = "espacios_images_db";
const STORE_NAME = "images";
const DB_VERSION = 1;


// ABRIR BASE DE DATOS

function openDatabase() {

    return new Promise((resolve, reject) => {

        const request = indexedDB.open(
            DB_NAME,
            DB_VERSION
        );

        request.onupgradeneeded = () => {

            const db = request.result;

            if (!db.objectStoreNames.contains(STORE_NAME)) {

                db.createObjectStore(STORE_NAME, {
                    keyPath: "id"
                });

            }

        };

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = () => {
            reject(request.error);
        };

    });

}


// GUARDAR UNA FOTOGRAFIA

export async function saveImage(file) {

    const db = await openDatabase();

    const id = crypto.randomUUID();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        const store = transaction.objectStore(
            STORE_NAME
        );

        store.put({
            id: id,
            file: file
        });

        transaction.oncomplete = () => {

            db.close();

            resolve(id);

        };

        transaction.onerror = () => {

            db.close();

            reject(transaction.error);

        };

        transaction.onabort = () => {

            db.close();

            reject(transaction.error);

        };

    });

}


// RECUPERAR UNA FOTOGRAFIA

export async function getImage(id) {

    const db = await openDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            STORE_NAME,
            "readonly"
        );

        const store = transaction.objectStore(
            STORE_NAME
        );

        const request = store.get(id);

        request.onsuccess = () => {

            resolve(request.result?.file || null);

        };

        request.onerror = () => {

            reject(request.error);

        };

        transaction.oncomplete = () => {

            db.close();

        };

        transaction.onabort = () => {

            db.close();

            reject(transaction.error);

        };

    });

}


// ELIMINAR UNA FOTOGRAFIA

export async function deleteImage(id) {

    const db = await openDatabase();

    return new Promise((resolve, reject) => {

        const transaction = db.transaction(
            STORE_NAME,
            "readwrite"
        );

        const store = transaction.objectStore(
            STORE_NAME
        );

        store.delete(id);

        transaction.oncomplete = () => {

            db.close();

            resolve();

        };

        transaction.onerror = () => {

            db.close();

            reject(transaction.error);

        };

        transaction.onabort = () => {

            db.close();

            reject(transaction.error);

        };

    });

}