// ==========================================
// OFICINAS ESPACIOS CRM
// Autor: Adolfo Keeling
// Academia: Kodigo.org
// Formulario de registro de usuarios
// ==========================================

import { useState } from "react";

function UserForm({ onAddUser }) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [company, setCompany] = useState("Oficinas Espacios");

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);


    // FUNCION PARA REGISTRAR EL USUARIO

    async function handleSubmit(event) {

        event.preventDefault();

        setError("");
        setMessage("");


        // VALIDAR CAMPOS VACIOS

        if (
            !name.trim() ||
            !email.trim() ||
            !phone.trim() ||
            !company.trim()
        ) {

            setError("Todos los campos son obligatorios.");

            return;
        }


        // VALIDAR CORREO ELECTRONICO

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.trim())) {

            setError("Ingresa un correo electronico valido.");

            return;
        }


        // CREAR OBJETO DEL USUARIO

        const newUser = {

            name: name.trim(),

            email: email.trim().toLowerCase(),

            phone: phone.trim(),

            company: {
                name: company.trim()
            }

        };


        // ENVIAR EL USUARIO AL COMPONENTE PADRE

        try {

            setSaving(true);

            await onAddUser(newUser);

            setMessage("Usuario registrado correctamente.");

            setName("");
            setEmail("");
            setPhone("");
            setCompany("Oficinas Espacios");

        } catch (error) {

            setError(error.message || "No se pudo registrar el usuario.");

        } finally {

            setSaving(false);

        }

    }


    // DISEÑO DEL FORMULARIO

    return (

        <form className="user-form" onSubmit={handleSubmit}>

            <h2>Registrar nuevo usuario</h2>

            <p>Completa los datos del agente inmobiliario.</p>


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


            <label htmlFor="user-name">
                Nombre completo *
            </label>

            <input
                id="user-name"
                type="text"
                placeholder="Nombre del agente inmobiliario"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
            />


            <label htmlFor="user-email">
                Correo electrónico *
            </label>

            <input
                id="user-email"
                type="email"
                placeholder="agente@ejemplo.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
            />


            <label htmlFor="user-phone">
                Teléfono *
            </label>

            <input
                id="user-phone"
                type="tel"
                placeholder="0000-0000"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                required
            />


            <label htmlFor="user-company">
                Empresa *
            </label>

            <input
                id="user-company"
                type="text"
                placeholder="Nombre de la empresa"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                required
            />


            <button type="submit" disabled={saving}>

                {saving ? "Registrando..." : "Registrar usuario"}

            </button>

        </form>

    );

}

export default UserForm;