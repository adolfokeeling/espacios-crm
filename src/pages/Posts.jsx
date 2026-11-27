// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Administracion de propiedades
// ==========================================

import { useState, useEffect } from "react";

import { Link, useSearchParams } from "react-router-dom";

import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";

import {
    getUsers,
    getPosts,
    createPost,
    updatePost,
    deletePost
} from "../services/api";

import {
    getStoredUsers,
    saveUsers,
    getStoredPosts,
    savePosts,
    generateId
} from "../services/storage";

import {
    saveImage,
    getImage,
    deleteImage
} from "../services/imageStorage";


// COMPONENTE PRINCIPAL

function Posts() {

    // ESTADOS DE LA APLICACION

    const [users, setUsers] = useState([]);

    const [posts, setPosts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [busy, setBusy] = useState(false);

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [editingPost, setEditingPost] = useState(null);

    const [editingImages, setEditingImages] = useState([]);

    const [search, setSearch] = useState("");

    const [operationFilter, setOperationFilter] = useState("Todas");

    const [formVersion, setFormVersion] = useState(0);


    // LEER PARAMETROS DE LA URL

    const [searchParams, setSearchParams] = useSearchParams();

    const selectedUserId = searchParams.get("userId") || "";

    const action = searchParams.get("action");


    // CARGAR USUARIOS Y PUBLICACIONES

    useEffect(() => {

        let active = true;

        async function loadData() {

            try {

                let usersData = getStoredUsers();

                let postsData = getStoredPosts();

                if (usersData === null) {

                    usersData = await getUsers();

                }

                if (postsData === null) {

                    postsData = await getPosts();

                }

                if (active) {

                    const validPosts = postsData.filter(
                        (post) => usersData.some(
                            (user) =>
                                String(user.id) === String(post.userId)
                        )
                    );

                    saveUsers(usersData);

                    savePosts(validPosts);

                    setUsers(usersData);

                    setPosts(validPosts);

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

        loadData();

        return () => {

            active = false;

        };

    }, []);


    // ABRIR FORMULARIO NUEVO

    function handleNewPost() {

        if (busy) return;

        setEditingPost(null);

        setEditingImages([]);

        setError("");

        setMessage("");

        setFormVersion((previous) => previous + 1);

        setShowForm(true);

    }


    // CERRAR FORMULARIO

    function handleCancel() {

        setShowForm(false);

        setEditingPost(null);

        setEditingImages([]);

        setSearchParams({});

    }


    // GUARDAR O EDITAR UNA PROPIEDAD

    async function handleSavePost(property, images) {

        if (busy) {

            throw new Error("Espera a que termine la operación.");

        }

        setBusy(true);

        setError("");

        setMessage("");

        const newImageIds = [];

        let committed = false;

        try {

            // VERIFICAR QUE EL USUARIO EXISTA

            const currentUsers = getStoredUsers() ?? users;

            const userExists = currentUsers.some(

                (user) =>
                    String(user.id) === String(property.userId)

            );

            if (!userExists) {

                throw new Error(
                    "El agente inmobiliario no existe."
                );

            }


            // GUARDAR FOTOGRAFIAS EN INDEXEDDB

            for (const file of images) {

                const imageId = await saveImage(file);

                newImageIds.push(imageId);

            }


            // OBJETO DE LA PUBLICACION

            const postData = {

                ...property,

                imageIds: newImageIds

            };

            const currentPosts = getStoredPosts() ?? posts;

            let updatedPosts;


            // EDITAR PUBLICACION EXISTENTE

            if (editingPost) {

                const previousPost = currentPosts.find(
                    (post) => post.id === editingPost.id
                );

                if (!previousPost) {

                    throw new Error(
                        "La publicación ya no está disponible."
                    );

                }

                if (typeof editingPost.id === "number") {

                    await updatePost(
                        editingPost.id,
                        property
                    );

                }

                const updatedPost = {

                    ...previousPost,

                    ...postData,

                    id: editingPost.id

                };

                updatedPosts = currentPosts.map(

                    (post) =>

                        post.id === editingPost.id

                            ? updatedPost

                            : post

                );


                // GUARDAR LOS CAMBIOS

                savePosts(updatedPosts);

                committed = true;

                setPosts(updatedPosts);


                // ELIMINAR FOTOGRAFIAS ANTERIORES

                const cleanup = await Promise.allSettled(

                    (previousPost.imageIds || []).map(
                        (id) => deleteImage(id)
                    )

                );

                setMessage(
                    cleanup.some((result) => result.status === "rejected")
                        ? "Propiedad actualizada. Algunas fotos antiguas no pudieron eliminarse."
                        : "Propiedad actualizada correctamente."
                );

            } else {


                // CREAR PUBLICACION EN LA API

                await createPost(property);


                // CREAR IDENTIFICADOR LOCAL UNICO

                const newPost = {

                    ...postData,

                    id: generateId(),

                    createdAt: new Date().toISOString()

                };


                // AGREGAR LA NUEVA PROPIEDAD

                updatedPosts = [

                    newPost,

                    ...currentPosts

                ];

                savePosts(updatedPosts);

                committed = true;

                setPosts(updatedPosts);

                setMessage(
                    "Propiedad publicada correctamente."
                );

            }


            // CERRAR FORMULARIO

            handleCancel();

        } catch (error) {


            // LIMPIAR FOTOS NUEVAS SI NO SE GUARDO EL ANUNCIO

            if (!committed) {

                await Promise.allSettled(

                    newImageIds.map(
                        (id) => deleteImage(id)
                    )

                );

            }

            throw error;

        } finally {

            setBusy(false);

        }

    }


    // PREPARAR UNA PUBLICACION PARA EDITAR

    async function handleEditPost(post) {

        if (busy) return;

        setBusy(true);

        setError("");

        setMessage("");

        try {

            const files = await Promise.all(

                (post.imageIds || []).map(

                    (id) => getImage(id)

                )

            );

            setEditingImages(

                files.filter(Boolean)

            );

            setEditingPost(post);

            setFormVersion((previous) => previous + 1);

            setShowForm(true);

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        } catch (error) {

            setError(

                "No se pudieron cargar las fotografías: " +

                error.message

            );

        } finally {

            setBusy(false);

        }

    }


    // ELIMINAR UNA PUBLICACION

    async function handleDeletePost(id) {

        if (busy) return;

        setBusy(true);

        setError("");

        setMessage("");

        try {

            const currentPosts = getStoredPosts() ?? posts;

            const post = currentPosts.find(

                (item) => item.id === id

            );

            if (!post) {

                throw new Error("Publicación no encontrada.");

            }


            // ELIMINAR EN LA API SI ES UN REGISTRO ORIGINAL

            if (typeof id === "number") {

                await deletePost(id);

            }


            // ELIMINAR DEL ARREGLO

            const updatedPosts = currentPosts.filter(

                (item) => item.id !== id

            );


            // GUARDAR CAMBIOS

            savePosts(updatedPosts);

            setPosts(updatedPosts);


            // ELIMINAR FOTOGRAFIAS DE INDEXEDDB

            const cleanup = await Promise.allSettled(

                (post.imageIds || []).map(

                    (imageId) => deleteImage(imageId)

                )

            );

            if (editingPost?.id === id) {

                handleCancel();

            }

            setMessage(
                cleanup.some((result) => result.status === "rejected")
                    ? "Publicación eliminada. Algunas fotografías no pudieron borrarse."
                    : "Publicación eliminada correctamente."
            );

        } catch (error) {

            setError(error.message);

        } finally {

            setBusy(false);

        }

    }


    // FILTRAR PUBLICACIONES

    const filteredPosts = posts.filter((post) => {

        const searchText = search.trim().toLowerCase();

        const content = `

      ${post.title || ""}

      ${post.body || ""}

      ${post.location || ""}

      ${post.propertyType || ""}

    `.toLowerCase();

        const matchesSearch = content.includes(searchText);

        const matchesOperation =

            operationFilter === "Todas" ||

            post.operation === operationFilter;

        return matchesSearch && matchesOperation;

    });


    // DISEÑO DE LA PAGINA

    return (

        <main className="posts-page">

            <div className="posts-heading">

                <div>

                    <h1>Publicaciones inmobiliarias</h1>

                    <p>
                        Administra las propiedades en venta y alquiler
                        de Oficinas Espacios.
                    </p>

                    <p>
                        Proyecto académico con datos de demostración.
                    </p>

                </div>


                <button

                    type="button"

                    onClick={handleNewPost}

                    disabled={loading || busy || users.length === 0}

                >

                    + Nueva propiedad

                </button>

            </div>


            {loading && (

                <p>Cargando publicaciones...</p>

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


            {!loading && users.length === 0 && (

                <div className="empty-message">

                    <p>
                        Debes registrar un agente inmobiliario
                        antes de publicar propiedades.
                    </p>

                    <Link to="/usuarios" className="btn">

                        Registrar usuario

                    </Link>

                </div>

            )}


            {/* FORMULARIO DE PROPIEDADES */}

            {!loading &&

                users.length > 0 &&

                (showForm || action === "create") && (

                    <PostForm

                        key={`${editingPost?.id || selectedUserId}-${formVersion}`}

                        users={users}

                        selectedUserId={selectedUserId}

                        editingPost={editingPost}

                        initialImages={editingImages}

                        onSavePost={handleSavePost}

                        onCancel={handleCancel}

                    />

                )}


            {/* BUSCADOR Y FILTROS */}

            <section className="property-toolbar">

                <div>

                    <label htmlFor="search-property">

                        Buscar propiedad

                    </label>

                    <input

                        id="search-property"

                        type="search"

                        placeholder="Casa, apartamento, San Salvador..."

                        value={search}

                        onChange={(event) =>
                            setSearch(event.target.value)
                        }

                    />

                </div>


                <div>

                    <label htmlFor="filter-operation">

                        Tipo de operación

                    </label>

                    <select

                        id="filter-operation"

                        value={operationFilter}

                        onChange={(event) =>
                            setOperationFilter(event.target.value)
                        }

                    >

                        <option value="Todas">

                            Todas las publicaciones

                        </option>

                        <option value="Venta">

                            En venta

                        </option>

                        <option value="Alquiler">

                            En alquiler

                        </option>

                    </select>

                </div>

            </section>


            {/* CONTADOR DE PUBLICACIONES */}

            <h2>

                Publicaciones: {filteredPosts.length}

            </h2>


            {!loading && !error && filteredPosts.length === 0 && (

                <p className="empty-message">

                    No hay publicaciones disponibles.

                </p>

            )}


            {/* LISTADO DE PROPIEDADES */}

            <section className="posts-container">

                {filteredPosts.map((post) => {

                    const user = users.find(

                        (item) =>
                            String(item.id) === String(post.userId)

                    );

                    return (

                        <PostCard

                            key={post.id}

                            post={post}

                            user={user}

                            onEditPost={handleEditPost}

                            onDeletePost={handleDeletePost}

                        />

                    );

                })}

            </section>

        </main>

    );

}

export default Posts;