// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Componente para cargar fotografias
// ==========================================

import { useState, useEffect, useRef } from "react";


// COMPONENTE PARA PREVISUALIZAR UNA FOTO

function ImagePreview({ file }) {

    const imageRef = useRef(null);

    useEffect(() => {

        const imageUrl = URL.createObjectURL(file);

        if (imageRef.current) {

            imageRef.current.src = imageUrl;

        }

        return () => {

            URL.revokeObjectURL(imageUrl);

        };

    }, [file]);

    return (

        <img
            ref={imageRef}
            alt="Fotografía de la propiedad"
        />

    );

}


// COMPONENTE PRINCIPAL

function ImageUploader({ images, onChange }) {

    const [error, setError] = useState("");

    const MAX_IMAGES = 4;

    const MAX_SIZE = 5 * 1024 * 1024;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];


    // SELECCIONAR FOTOGRAFIAS

    function handleSelectImages(event) {

        setError("");

        const files = Array.from(
            event.target.files
        );

        event.target.value = "";

        if (files.length === 0) return;


        // VALIDAR CANTIDAD DE FOTOGRAFIAS

        if (images.length + files.length > MAX_IMAGES) {

            setError(
                "Solamente puedes agregar cuatro fotografías."
            );

            return;

        }


        // VALIDAR TIPO Y TAMAÑO

        for (const file of files) {

            if (!allowedTypes.includes(file.type)) {

                setError(
                    "Solo se permiten imágenes JPG, PNG y WEBP."
                );

                return;

            }

            if (file.size > MAX_SIZE) {

                setError(
                    "Cada fotografía debe pesar menos de 5 MB."
                );

                return;

            }

        }


        // AGREGAR FOTOGRAFIAS

        onChange([...images, ...files]);

    }


    // ELIMINAR UNA FOTOGRAFIA

    function handleRemoveImage(index) {

        const updatedImages = images.filter(

            (_, position) => position !== index

        );

        onChange(updatedImages);

        setError("");

    }


    // DISEÑO DEL COMPONENTE

    return (

        <section className="image-uploader">

            <h2>Fotografías de la propiedad</h2>

            <p>
                Agrega hasta cuatro fotografías del inmueble.
            </p>


            {error && (

                <p className="error" role="alert">

                    {error}

                </p>

            )}


            <div className="image-grid">

                {images.map((file, index) => (

                    <article
                        className="image-card"
                        key={index}
                    >

                        <ImagePreview file={file} />

                        <div className="image-card-info">

                            <p>Fotografía {index + 1}</p>

                            <button
                                type="button"
                                className="btn-delete"
                                onClick={() => handleRemoveImage(index)}
                            >
                                Eliminar
                            </button>

                        </div>

                    </article>

                ))}


                {Array.from({
                    length: MAX_IMAGES - images.length
                }).map((_, index) => (

                    <label
                        className="image-placeholder"
                        key={`empty-${index}`}
                    >

                        <span className="image-plus">+</span>

                        <strong>
                            Fotografía {images.length + index + 1}
                        </strong>

                        <span>Seleccionar imagen</span>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            multiple
                            onChange={handleSelectImages}
                        />

                    </label>

                ))}

            </div>


            <p className="image-counter">

                {images.length} de {MAX_IMAGES} fotografías.

            </p>

            <p className="image-help">

                Formatos permitidos: JPG, PNG y WEBP.
                Tamaño máximo: 5 MB por fotografía.

            </p>

        </section>

    );

}

export default ImageUploader;