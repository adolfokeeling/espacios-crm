// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Administracion de usuarios
// ==========================================

import { useState, useEffect } from "react";

import UserForm from "../components/UserForm";
import UserCard from "../components/UserCard";

import {
    getUsers,
    getPosts,
    createUser,
    updateUser,
    deleteUser
} from "../services/api";

import {
    getStoredUsers,
    saveUsers,
    getStoredPosts,
    savePosts,
    generateId
} from "../services/storage";


function Users() {

    // ESTADOS DE LA APLICACION

    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");

    const [editingUser, setEditingUser] = useState(null);

    const [busy, setBusy] = useState(false);


    // CARGAR USUARIOS

    useEffect(() => {

        let active = true;

        async function loadUsers() {

            try {

                const storedUsers = getStoredUsers();

                if (storedUsers !== null) {

                    if (active) {
                        setUsers(storedUsers);
                    }

                } else {

                    const data = await getUsers();

                    if (active) {

                        saveUsers(data);

                        setUsers(data);

                    }

                }

            } catch (error) {

                if (active) {
                    setError(error.message);
                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }

        }

        loadUsers();

        return () => {
            active = false;
        };

    }, []);


    // CREAR NUEVO USUARIO

    async function handleAddUser(newUser) {

        if (busy) {
            throw new Error("Espera a que termine la operación.");
        }

        const emailExists = users.some(
            (user) =>
                user.email.toLowerCase() === newUser.email.toLowerCase()
        );

        if (emailExists) {

            throw new Error("Este correo ya está registrado.");

        }

        setBusy(true);
        setError("");
        setMessage("");

        try {

            const response = await createUser(newUser);

            const user = {
                ...response,
                ...newUser,
                id: generateId()
            };

            const updatedUsers = [...users, user];

            saveUsers(updatedUsers);

            setUsers(updatedUsers);

        } finally {

            setBusy(false);

        }

    }


    // SELECCIONAR USUARIO PARA EDITAR

    function handleEditUser(user) {

        if (busy) return;

        setEditingUser({
            ...user,
            company: {
                ...user.company
            }
        });

        setError("");
        setMessage("");

    }


    // GUARDAR USUARIO EDITADO

    async function handleSaveEdit(event) {

        event.preventDefault();

        if (busy) return;

        setError("");
        setMessage("");

        const updatedUser = {

            ...editingUser,

            name: editingUser.name.trim(),

            email: editingUser.email.trim().toLowerCase(),

            phone: (editingUser.phone || "").trim(),

            company: {
                ...editingUser.company,
                name: (editingUser.company?.name || "").trim()
            }

        };

        if (
            !updatedUser.name ||
            !updatedUser.email ||
            !updatedUser.phone ||
            !updatedUser.company.name
        ) {

            setError("Todos los campos son obligatorios.");

            return;

        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(updatedUser.email)) {

            setError("Ingresa un correo electrónico válido.");

            return;

        }

        const emailExists = users.some(
            (user) =>
                user.id !== updatedUser.id &&
                user.email.toLowerCase() === updatedUser.email
        );

        if (emailExists) {

            setError("El correo pertenece a otro usuario.");

            return;

        }

        setBusy(true);

        try {

            // Editar en la API solo usuarios originales

            if (typeof updatedUser.id === "number") {

                await updateUser(
                    updatedUser.id,
                    updatedUser
                );

            }

            const updatedUsers = users.map((user) =>

                user.id === updatedUser.id
                    ? updatedUser
                    : user

            );

            saveUsers(updatedUsers);

            setUsers(updatedUsers);

            setEditingUser(null);

            setMessage("Usuario actualizado correctamente.");

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }

    }


    // ELIMINAR USUARIO Y SUS PUBLICACIONES

    async function handleDeleteUser(id) {

        if (busy) return;

        setBusy(true);
        setError("");
        setMessage("");

        try {

            let posts = getStoredPosts();

            if (posts === null) {

                posts = await getPosts();

            }

            const updatedPosts = posts.filter(

                (post) => String(post.userId) !== String(id)

            );

            // Eliminar en la API solo usuarios originales

            if (typeof id === "number") {

                await deleteUser(id);

            }

            const updatedUsers = users.filter(

                (user) => user.id !== id

            );

            savePosts(updatedPosts);

            saveUsers(updatedUsers);

            setUsers(updatedUsers);

            if (editingUser?.id === id) {

                setEditingUser(null);

            }

            setMessage(
                "Usuario y sus publicaciones eliminados correctamente."
            );

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }

    }


    // DISEÑO DE LA PAGINA

    return (

        <main className="users-page">

            <h1>Administración de usuarios</h1>

            <p>
                Registra y administra los agentes
                inmobiliarios de Oficinas Espacios.
            </p>

            <p>
                Proyecto académico con datos de demostración.
            </p>


            {loading && (

                <p>Cargando usuarios...</p>

            )}


            {error && (

                <p className="error" role="alert">

                    {error}

                </p>

            )}


            {message && (

                <p className="message" role="status">

                    {message}

                </p>

            )}


            {/* FORMULARIO DE REGISTRO */}

            {!loading && !editingUser && (

                <UserForm onAddUser={handleAddUser} />

            )}


            {/* FORMULARIO DE EDICION */}

            {editingUser && (

                <form onSubmit={handleSaveEdit}>

                    <h2>Editar usuario</h2>

                    <label htmlFor="edit-name">
                        Nombre completo
                    </label>

                    <input
                        id="edit-name"
                        type="text"
                        value={editingUser.name}
                        onChange={(event) =>
                            setEditingUser({
                                ...editingUser,
                                name: event.target.value
                            })
                        }
                        required
                    />


                    <label htmlFor="edit-email">
                        Correo electrónico
                    </label>

                    <input
                        id="edit-email"
                        type="email"
                        value={editingUser.email}
                        onChange={(event) =>
                            setEditingUser({
                                ...editingUser,
                                email: event.target.value
                            })
                        }
                        required
                    />


                    <label htmlFor="edit-phone">
                        Teléfono
                    </label>

                    <input
                        id="edit-phone"
                        type="tel"
                        value={editingUser.phone || ""}
                        onChange={(event) =>
                            setEditingUser({
                                ...editingUser,
                                phone: event.target.value
                            })
                        }
                        required
                    />


                    <label htmlFor="edit-company">
                        Empresa
                    </label>

                    <input
                        id="edit-company"
                        type="text"
                        value={editingUser.company?.name || ""}
                        onChange={(event) =>
                            setEditingUser({
                                ...editingUser,
                                company: {
                                    ...editingUser.company,
                                    name: event.target.value
                                }
                            })
                        }
                        required
                    />


                    <button type="submit" disabled={busy}>

                        {busy ? "Guardando..." : "Guardar cambios"}

                    </button>


                    <button
                        type="button"
                        className="btn-delete"
                        disabled={busy}
                        onClick={() => setEditingUser(null)}
                    >

                        Cancelar

                    </button>

                </form>

            )}


            {/* LISTADO DE USUARIOS */}

            <h2>Usuarios registrados: {users.length}</h2>


            {!loading && !error && users.length === 0 && (

                <p className="empty-message">

                    No hay usuarios registrados.

                </p>

            )}


            <section className="users-container">

                {users.map((user) => (

                    <UserCard
                        key={user.id}
                        user={user}
                        onEditUser={handleEditUser}
                        onDeleteUser={handleDeleteUser}
                    />

                ))}

            </section>

        </main>

    );

}

export default Users;