// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Tarjeta de usuario
// ==========================================

import { Link } from "react-router-dom";

function UserCard({ user, onEditUser, onDeleteUser }) {

    // GENERAR INICIALES DEL USUARIO

    const initials = user.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0))
        .join("")
        .toUpperCase();


    // CONFIRMAR ELIMINACION DEL USUARIO

    function handleDelete() {

        const confirmed = window.confirm(
            `¿Deseas eliminar a ${user.name} y sus publicaciones?`
        );

        if (confirmed) {

            onDeleteUser(user.id);

        }

    }


    // DISEÑO DE LA TARJETA

    return (

        <article className="user-card">

            <div className="user-card-header">

                <div className="user-avatar">
                    {initials}
                </div>

                <div>

                    <h2>{user.name}</h2>

                    <p>Agente inmobiliario</p>

                </div>

            </div>


            <div className="user-info">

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


            <div className="user-actions">

                <Link
                    to={`/publicaciones?userId=${user.id}&action=create`}
                    className="btn"
                >
                    + Crear publicación
                </Link>


                <Link
                    to={`/usuarios/${user.id}`}
                    className="btn btn-view"
                >
                    Ver publicaciones
                </Link>


                <button
                    type="button"
                    className="btn-edit"
                    onClick={() => onEditUser(user)}
                >
                    Editar usuario
                </button>


                <button
                    type="button"
                    className="btn-delete"
                    onClick={handleDelete}
                >
                    Eliminar usuario
                </button>

            </div>

        </article>

    );

}

export default UserCard;