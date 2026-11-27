import { Link } from "react-router-dom";

function Home() {
    return (
        <main className="home">

            <section className="hero">

                <img
                    className="hero-image"
                    src="https://res.cloudinary.com/df2znnugs/image/upload/v1791208638/bann-real-state_bybbn0.png"
                    alt="Oficinas Espacios Bienes Raíces"
                />

                <h1>Bienvenido a ESPACIOS CRM</h1>

                <p>
                    Sistema de administración de agentes
                    inmobiliarios y publicaciones de propiedades.
                </p>

            </section>

            <section className="home-cards">

                <article className="home-card">

                    <img
                        src="https://res.cloudinary.com/df2znnugs/image/upload/v1791405103/14_servicio-al-clientejpg-750x400_c3xk3i.jpg"
                        alt="Agentes inmobiliarios"
                    />

                    <h2>Usuarios</h2>

                    <p>
                        Consulta nuestros agentes inmobiliarios,
                        sus datos y sus publicaciones.
                    </p>

                    <Link to="/usuarios" className="btn">
                        Ver usuarios
                    </Link>

                </article>

                <article className="home-card">

                    <img
                        src="https://res.cloudinary.com/df2znnugs/image/upload/v1791405184/sala_de_reuniones_ncq9m8.jpg"
                        alt="Administración inmobiliaria"
                    />

                    <h2>Publicaciones</h2>

                    <p>
                        Crea, edita y elimina publicaciones
                        de nuestro sistema inmobiliario.
                    </p>

                    <Link to="/publicaciones" className="btn">
                        Ver publicaciones
                    </Link>

                </article>

            </section>

        </main>
    );
}

export default Home;