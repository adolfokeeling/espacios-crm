import { useState, useEffect } from "react";
import { getImage } from "../services/imageStorage";


// COMPONENTE PARA MOSTRAR FOTOGRAFIAS

function PropertyImage({ imageId, index }) {

    const [url, setUrl] = useState("");
    const [error, setError] = useState(false);

    useEffect(() => {

        let active = true;
        let imageUrl = "";

        async function loadImage() {

            try {

                const file = await getImage(imageId);

                if (!active) return;

                if (file) {

                    imageUrl = URL.createObjectURL(file);

                    setUrl(imageUrl);

                } else {

                    setError(true);

                }

            } catch {

                if (active) {
                    setError(true);
                }

            }

        }

        loadImage();

        return () => {

            active = false;

            if (imageUrl) {
                URL.revokeObjectURL(imageUrl);
            }

        };

    }, [imageId]);

    if (error) {
        return <p>Fotografía no disponible.</p>;
    }

    if (!url) {
        return <p>Cargando fotografía...</p>;
    }

    return (
        <img
            src={url}
            alt={`Fotografía ${index + 1} de la propiedad`}
            loading="lazy"
        />
    );

}


// COMPONENTE PRINCIPAL

function PostCard({ post, user, onEditPost, onDeletePost }) {

    const imageIds = post.imageIds || [];


    // FORMATO DEL PRECIO

    const formattedPrice = new Intl.NumberFormat(
        "en-US",
        {
            style: "currency",
            currency: "USD",
            maximumFractionDigits: 2
        }
    ).format(post.price || 0);


    // CONFIRMAR ELIMINACION

    function handleDelete() {

        const confirmed = window.confirm(
            `¿Deseas eliminar la publicación "${post.title}"?`
        );

        if (confirmed) {
            onDeletePost(post.id);
        }

    }


    return (

        <article className="post-card property-card">

            {/* FOTOGRAFIAS */}

            {imageIds.length > 0 ? (

                <div className="property-gallery">

                    {imageIds.map((imageId, index) => (

                        <PropertyImage
                            key={imageId}
                            imageId={imageId}
                            index={index}
                        />

                    ))}

                </div>

            ) : (

                <div className="property-no-image">
                    Sin fotografías
                </div>

            )}


            {/* INFORMACION DE LA PROPIEDAD */}

            <div className="property-content">

                <span className="property-operation">

                    {post.operation || "Publicación de prueba"}

                </span>

                <h2>{post.title}</h2>

                {post.propertyType && (
                    <p>{post.propertyType}</p>
                )}

                {post.location && (
                    <p className="property-location">
                        {post.location}
                    </p>
                )}

                {post.price != null && (

                    <h3 className="property-price">

                        {formattedPrice}

                        {post.operation === "Alquiler" && (
                            <small> / mes</small>
                        )}

                    </h3>

                )}


                {/* CARACTERISTICAS */}

                <div className="property-features">

                    {post.bedrooms != null && (
                        <p>Habitaciones: {post.bedrooms}</p>
                    )}

                    {post.bathrooms != null && (
                        <p>Baños: {post.bathrooms}</p>
                    )}

                    {post.parking != null && (
                        <p>Parqueos: {post.parking}</p>
                    )}

                    {post.landArea != null && (
                        <p>Terreno: {post.landArea} v²</p>
                    )}

                    {post.constructionArea != null && (
                        <p>Construcción: {post.constructionArea} m²</p>
                    )}

                </div>


                {/* DESCRIPCION */}

                <div className="property-description">

                    <h3>Descripción</h3>

                    <p>{post.body}</p>

                </div>


                {/* AGENTE INMOBILIARIO */}

                <div className="property-agent">

                    <h3>Agente inmobiliario</h3>

                    <p>
                        <strong>
                            {user?.name || "Usuario no disponible"}
                        </strong>
                    </p>

                    <p>{user?.company?.name}</p>

                    <p>{user?.email}</p>

                    <p>{user?.phone}</p>

                </div>


                {/* BOTONES */}

                <div className="property-actions">

                    {onEditPost && (

                        <button
                            type="button"
                            onClick={() => onEditPost(post)}
                        >
                            Editar
                        </button>

                    )}

                    {onDeletePost && (

                        <button
                            type="button"
                            className="btn-delete"
                            onClick={handleDelete}
                        >
                            Eliminar
                        </button>

                    )}

                </div>

            </div>

        </article>

    );

}

export default PostCard;