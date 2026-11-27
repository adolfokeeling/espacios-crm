// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Detalle de publicaciones por usuario
// ==========================================

import { useState, useEffect } from "react";

import { useParams, Link } from "react-router-dom";

import PostCard from "../components/PostCard";

import {
    getUsers,
    getPostsByUser
} from "../services/api";

import {
    getStoredUsers,
    getStoredPosts
} from "../services/storage";


function UserDetail() {

    // OBTENER EL ID DESDE LA URL

    const { id } = useParams();


    // ESTADOS DE REACT

    const [user, setUser] = useState(null);

    const [posts, setPosts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // CARGAR INFORMACION DEL USUARIO

    useEffect(() => {

        let active = true;

        async function loadUserDetail() {

            try {

                let users = getStoredUsers();

                if (users === null) {

                    users = await getUsers();

                }


                // BUSCAR EL USUARIO

                const selectedUser = users.find(

                    (item) =>
                        String(item.id) === String(id)

                );


                if (!selectedUser) {

                    throw new Error(
                        "El usuario no existe o fue eliminado."
                    );

                }


                // OBTENER PUBLICACIONES

                let userPosts = getStoredPosts();


                if (userPosts === null) {

                    if (typeof selectedUser.id === "number") {

                        userPosts = await getPostsByUser(id);

                    } else {

                        userPosts = [];

                    }

                }


                // FILTRAR PUBLICACIONES POR USUARIO

                const filteredPosts = userPosts.filter(

                    (post) =>
                        String(post.userId) === String(id)

                );


                if (active) {

                    setUser(selectedUser);

                    setPosts(filteredPosts);

                    setError("");

                }

            } catch (error) {

                if (active) {

                    setUser(null);

                    setPosts([]);

                    setError(error.message);

                }

            } finally {

                if (active) {

                    setLoading(false);

                }

            }

        }

        loadUserDetail();

        return () => {

            active = false;

        };

    }, [id]);


    // ESTADISTICAS DEL USUARIO

    const forSale = posts.filter(

        (post) => post.operation === "Venta"

    ).length;


    const forRent = posts.filter(

        (post) => post.operation === "Alquiler"

    ).length;


    // MOSTRAR ESTADO DE CARGA

    if (loading) {

        return (

            <main className="user-detail">

                <p>Cargando información del usuario...</p>

            </main>

        );

    }


    // MOSTRAR ERRORES

    if (error || !user) {

        return (

            <main className="user-detail">

                <h1>Usuario no disponible</h1>

                <p className="error" role="alert">

                    {error || "No se encontró el usuario."}

                </p>

                <Link to="/usuarios" className="btn">

                    Regresar a usuarios

                </Link>

            </main>

        );

    }


    // GENERAR INICIALES

    const initials = user.name

        .trim()

        .split(/\s+/)

        .slice(0, 2)

        .map((word) => word.charAt(0))

        .join("")

        .toUpperCase();


    // DISEÑO DE LA PAGINA

    return (

        <main className="user-detail">

            <Link to="/usuarios" className="btn">

                ← Regresar a usuarios

            </Link>


            <section className="agent-profile">

                <div className="user-card-header">

                    <div className="user-avatar">

                        {initials}

                    </div>

                    <div>

                        <h1>{user.name}</h1>

                        <p>Agente inmobiliario</p>

                    </div>

                </div>


                <div className="agent-contact">

                    <p>

                        <strong>Correo:</strong> {user.email}

                    </p>

                    <p>

                        <strong>Teléfono:</strong>{" "}

                        {user.phone || "No disponible"}

                    </p>

                    <p>

                        <strong>Empresa:</strong>{" "}

                        {user.company?.name || "No disponible"}

                    </p>

                </div>


                {/* ESTADISTICAS */}

                <div className="agent-stats">

                    <div>

                        <h2>{posts.length}</h2>

                        <p>Publicaciones</p>

                    </div>

                    <div>

                        <h2>{forSale}</h2>

                        <p>En venta</p>

                    </div>

                    <div>

                        <h2>{forRent}</h2>

                        <p>En alquiler</p>

                    </div>

                </div>


                <Link

                    to={`/publicaciones?userId=${user.id}&action=create`}

                    className="btn"

                >

                    + Crear publicación

                </Link>

            </section>


            <h2>

                Publicaciones de {user.name}

            </h2>


            {/* MENSAJE SI NO HAY PUBLICACIONES */}

            {posts.length === 0 && (

                <div className="empty-message">

                    <h3>No hay publicaciones disponibles</h3>

                    <p>

                        Este agente inmobiliario todavía no

                        ha publicado ninguna propiedad.

                    </p>

                </div>

            )}


            {/* PUBLICACIONES FILTRADAS */}

            <section className="posts-container">

                {posts.map((post) => (

                    <PostCard

                        key={post.id}

                        post={post}

                        user={user}

                    />

                ))}

            </section>

        </main>

    );

}


// REINICIAR EL COMPONENTE SI CAMBIA EL ID

function UserDetailPage() {

    const { id } = useParams();

    return <UserDetail key={id} />;

}

export default UserDetailPage;