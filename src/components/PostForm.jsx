// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Formulario de propiedades inmobiliarias
// ==========================================

import { useState } from "react";

import ImageUploader from "./ImageUploader";


// VALORES INICIALES DEL FORMULARIO

function initialForm(userId, post) {

    return {

        userId: String(post?.userId ?? userId ?? ""),

        title: post?.title ?? "",

        operation: post?.operation ?? "Venta",

        propertyType: post?.propertyType ?? "Casa",

        price: post?.price ?? "",

        location: post?.location ?? "",

        landArea: post?.landArea ?? "",

        constructionArea: post?.constructionArea ?? "",

        bedrooms: post?.bedrooms ?? "",

        bathrooms: post?.bathrooms ?? "",

        parking: post?.parking ?? "",

        body: post?.body ?? ""

    };

}


// COMPONENTE PRINCIPAL

function PostForm({

    users = [],

    selectedUserId = "",

    editingPost = null,

    initialImages = [],

    onSavePost,

    onCancel

}) {


    // ESTADOS DEL FORMULARIO

    const [form, setForm] = useState(
        () => initialForm(selectedUserId, editingPost)
    );

    const [images, setImages] = useState(
        initialImages
    );

    const [error, setError] = useState("");

    const [message, setMessage] = useState("");

    const [saving, setSaving] = useState(false);


    // DETECTAR CAMBIOS EN LOS CAMPOS

    function handleChange(event) {

        const { name, value } = event.target;

        setForm((previous) => ({

            ...previous,

            [name]: value

        }));

    }


    // CONVERTIR CAMPOS NUMERICOS OPCIONALES

    function optionalNumber(value) {

        return value === "" ? null : Number(value);

    }


    // PROCESAR EL FORMULARIO

    async function handleSubmit(event) {

        event.preventDefault();

        if (saving) return;

        setError("");
        setMessage("");


        // VALIDAR CAMPOS OBLIGATORIOS

        if (

            !form.userId ||

            !form.title.trim() ||

            !form.location.trim() ||

            !form.body.trim() ||

            String(form.price).trim() === ""

        ) {

            setError(
                "Completa todos los campos obligatorios."
            );

            return;

        }


        // VERIFICAR QUE EL USUARIO EXISTA

        const selectedUser = users.find(

            (user) =>
                String(user.id) === String(form.userId)

        );

        if (!selectedUser) {

            setError(
                "Selecciona un agente inmobiliario registrado."
            );

            return;

        }


        // VALIDAR PRECIO

        if (

            !Number.isFinite(Number(form.price)) ||

            Number(form.price) <= 0

        ) {

            setError(
                "El precio debe ser mayor que cero."
            );

            return;

        }


        // VALIDAR MEDIDAS Y CANTIDADES

        const numericFields = [

            "landArea",

            "constructionArea",

            "bedrooms",

            "bathrooms",

            "parking"

        ];

        const invalidNumber = numericFields.some(

            (field) =>

                form[field] !== "" &&

                (

                    !Number.isFinite(Number(form[field])) ||

                    Number(form[field]) < 0

                )

        );

        if (invalidNumber) {

            setError(
                "Las medidas y cantidades no pueden ser negativas."
            );

            return;

        }


        // VALIDAR FOTOGRAFIAS

        if (images.length > 4) {

            setError(
                "Solo puedes agregar hasta cuatro fotografías."
            );

            return;

        }


        // CREAR OBJETO DE LA PUBLICACION

        const property = {

            userId: selectedUser.id,

            title: form.title.trim(),

            operation: form.operation,

            propertyType: form.propertyType,

            price: Number(form.price),

            location: form.location.trim(),

            landArea: optionalNumber(form.landArea),

            constructionArea: optionalNumber(
                form.constructionArea
            ),

            bedrooms: optionalNumber(form.bedrooms),

            bathrooms: optionalNumber(form.bathrooms),

            parking: optionalNumber(form.parking),

            body: form.body.trim()

        };


        // ENVIAR DATOS AL COMPONENTE PADRE

        try {

            setSaving(true);

            await onSavePost(property, images);

            setMessage(

                editingPost

                    ? "Propiedad actualizada correctamente."

                    : "Propiedad publicada correctamente."

            );


            // LIMPIAR FORMULARIO SI ES NUEVA PROPIEDAD

            if (!editingPost) {

                setForm(

                    initialForm(selectedUserId, null)

                );

                setImages([]);

            }

        } catch (error) {

            setError(

                error.message ||

                "No se pudo guardar la propiedad."

            );

        } finally {

            setSaving(false);

        }

    }


    // DISEÑO DEL FORMULARIO

    return (

        <form

            className="property-form"

            onSubmit={handleSubmit}

        >

            <h2>

                {editingPost

                    ? "Editar propiedad"

                    : "Registrar nueva propiedad"}

            </h2>

            <p>

                Completa la información del inmueble.

                Los campos marcados con * son obligatorios.

            </p>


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


            <fieldset

                className="property-fields"

                disabled={saving}

            >


                {/* AGENTE INMOBILIARIO */}

                <label htmlFor="property-user">

                    Agente inmobiliario *

                </label>

                <select

                    id="property-user"

                    name="userId"

                    value={form.userId}

                    onChange={handleChange}

                    required

                >

                    <option value="">

                        Selecciona un agente inmobiliario

                    </option>

                    {users.map((user) => (

                        <option

                            key={user.id}

                            value={String(user.id)}

                        >

                            {user.name} — {user.company?.name}

                        </option>

                    ))}

                </select>


                {users.length === 0 && (

                    <p className="empty-message">

                        Primero debes registrar un usuario.

                    </p>

                )}


                {/* TITULO */}

                <label htmlFor="property-title">

                    Título de la publicación *

                </label>

                <input

                    id="property-title"

                    name="title"

                    type="text"

                    placeholder="Casa en venta en Miramonte"

                    value={form.title}

                    onChange={handleChange}

                    maxLength={120}

                    required

                />


                {/* CAMPOS EN DOS COLUMNAS */}

                <div className="property-form-grid">


                    <div>

                        <label htmlFor="property-operation">

                            Tipo de operación *

                        </label>

                        <select

                            id="property-operation"

                            name="operation"

                            value={form.operation}

                            onChange={handleChange}

                            required

                        >

                            <option value="Venta">

                                Venta

                            </option>

                            <option value="Alquiler">

                                Alquiler

                            </option>

                        </select>

                    </div>


                    <div>

                        <label htmlFor="property-type">

                            Tipo de propiedad *

                        </label>

                        <select

                            id="property-type"

                            name="propertyType"

                            value={form.propertyType}

                            onChange={handleChange}

                            required

                        >

                            <option value="Casa">Casa</option>

                            <option value="Apartamento">

                                Apartamento

                            </option>

                            <option value="Terreno">Terreno</option>

                            <option value="Oficina">Oficina</option>

                            <option value="Local comercial">

                                Local comercial

                            </option>

                            <option value="Bodega">Bodega</option>

                        </select>

                    </div>


                    <div>

                        <label htmlFor="property-price">

                            {form.operation === "Alquiler"

                                ? "Precio mensual en USD *"

                                : "Precio de venta en USD *"}

                        </label>

                        <input

                            id="property-price"

                            name="price"

                            type="number"

                            min="0.01"

                            step="0.01"

                            placeholder="285000"

                            value={form.price}

                            onChange={handleChange}

                            required

                        />

                    </div>


                    <div>

                        <label htmlFor="property-location">

                            Ubicación *

                        </label>

                        <input

                            id="property-location"

                            name="location"

                            type="text"

                            placeholder="San Salvador"

                            value={form.location}

                            onChange={handleChange}

                            required

                        />

                    </div>


                    <div>

                        <label htmlFor="property-land">

                            Terreno en varas cuadradas

                        </label>

                        <input

                            id="property-land"

                            name="landArea"

                            type="number"

                            min="0"

                            step="0.01"

                            placeholder="450"

                            value={form.landArea}

                            onChange={handleChange}

                        />

                    </div>


                    <div>

                        <label htmlFor="property-construction">

                            Construcción en metros cuadrados

                        </label>

                        <input

                            id="property-construction"

                            name="constructionArea"

                            type="number"

                            min="0"

                            step="0.01"

                            placeholder="250"

                            value={form.constructionArea}

                            onChange={handleChange}

                        />

                    </div>


                    <div>

                        <label htmlFor="property-bedrooms">

                            Habitaciones

                        </label>

                        <input

                            id="property-bedrooms"

                            name="bedrooms"

                            type="number"

                            min="0"

                            step="1"

                            placeholder="4"

                            value={form.bedrooms}

                            onChange={handleChange}

                        />

                    </div>


                    <div>

                        <label htmlFor="property-bathrooms">

                            Baños

                        </label>

                        <input

                            id="property-bathrooms"

                            name="bathrooms"

                            type="number"

                            min="0"

                            step="0.5"

                            placeholder="3"

                            value={form.bathrooms}

                            onChange={handleChange}

                        />

                    </div>


                    <div>

                        <label htmlFor="property-parking">

                            Parqueos

                        </label>

                        <input

                            id="property-parking"

                            name="parking"

                            type="number"

                            min="0"

                            step="1"

                            placeholder="2"

                            value={form.parking}

                            onChange={handleChange}

                        />

                    </div>


                </div>


                {/* DESCRIPCION */}

                <label htmlFor="property-description">

                    Descripción de la propiedad *

                </label>

                <textarea

                    id="property-description"

                    name="body"

                    placeholder="Describe las características del inmueble..."

                    value={form.body}

                    onChange={handleChange}

                    rows={6}

                    required

                />


                {/* CARGADOR DE FOTOGRAFIAS */}

                <ImageUploader

                    images={images}

                    onChange={setImages}

                />


            </fieldset>


            {/* BOTONES DEL FORMULARIO */}

            <div className="property-form-actions">

                <button

                    type="submit"

                    disabled={saving || users.length === 0}

                >

                    {saving

                        ? "Guardando..."

                        : editingPost

                            ? "Guardar cambios"

                            : "Publicar propiedad"}

                </button>


                {onCancel && (

                    <button

                        type="button"

                        className="btn-edit"

                        disabled={saving}

                        onClick={onCancel}

                    >

                        Cancelar

                    </button>

                )}

            </div>


        </form>

    );

}

export default PostForm;