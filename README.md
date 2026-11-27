# ESPACIOS CRM

## Real Estate Management System

Sistema de administración inmobiliaria desarrollado
para Oficinas Espacios, El Salvador.

Proyecto académico individual de la academia Kodigo.org.

**Autor:** Adolfo Keeling
**Academia:** Kodigo.org
**Programa:** Desarrollo Frontend
**Año:** 2026

---

## Descripción del proyecto

ESPACIOS CRM es una aplicación web desarrollada con ReactJS
que permite administrar agentes inmobiliarios y publicaciones
de propiedades en venta o alquiler.

La aplicación consume la API pública JSONPlaceholder
mediante Fetch y utiliza almacenamiento local para
conservar los usuarios, las publicaciones y las fotografías.

---

## Tecnologías utilizadas

- ReactJS
- JavaScript
- HTML5
- CSS3
- Vite
- PNPM
- React Router DOM
- Fetch API
- JSONPlaceholder
- localStorage
- IndexedDB
- Cloudinary (imágenes corporativas)
- ESLint
- Antigravity IDE

---

## Funcionalidades

### Administración de usuarios

- Consultar usuarios desde la API.
- Registrar nuevos agentes inmobiliarios.
- Editar usuarios.
- Eliminar usuarios.
- Validar campos obligatorios.
- Validar correos electrónicos duplicados.
- Consultar publicaciones por usuario.

### Administración de propiedades

- Crear publicaciones inmobiliarias.
- Editar publicaciones.
- Eliminar publicaciones.
- Seleccionar agente inmobiliario.
- Publicar propiedades en venta o alquiler.
- Registrar precios en dólares.
- Registrar ubicación y descripción.
- Registrar medidas de terreno y construcción.
- Registrar habitaciones, baños y parqueos.
- Incorporar hasta cuatro fotografías por propiedad.
- Previsualizar fotografías.
- Buscar propiedades.
- Filtrar propiedades por tipo de operación.

### Almacenamiento

- Persistencia de usuarios mediante localStorage.
- Persistencia de publicaciones mediante localStorage.
- Almacenamiento de fotografías mediante IndexedDB.

### Diseño

- Diseño responsive.
- Identidad gráfica de Oficinas Espacios.
- Tipografías Oswald y Open Sans.
- Interfaz adaptable a computadoras, tablets y celulares.

---

## Requisitos académicos de Kodigo

- [x] Uso obligatorio de ReactJS.
- [x] React Router para navegación.
- [x] Consumo de API mediante Fetch.
- [x] Uso de React Hooks.
- [x] Componentes organizados y reutilizables.
- [x] Página de inicio.
- [x] Vista de usuarios.
- [x] Vista de publicaciones.
- [x] Detalle de publicaciones por usuario.
- [x] Creación de publicaciones.
- [x] Edición de publicaciones.
- [x] Eliminación de publicaciones.
- [x] Validación de formularios.
- [x] Mensajes de confirmación.
- [x] Mensajes cuando no hay datos disponibles.

---

## React Hooks utilizados

- useState
- useEffect
- useRef

### Hooks de React Router

- useParams
- useSearchParams

---

## API utilizada

JSONPlaceholder

https://jsonplaceholder.typicode.com/

### Endpoints

| Método | Endpoint | Función |
|--------|----------|---------|
| GET | /users | Obtener usuarios |
| GET | /users/:id | Obtener un usuario |
| POST | /users | Crear usuario |
| PUT | /users/:id | Editar usuario |
| DELETE | /users/:id | Eliminar usuario |
| GET | /posts | Obtener publicaciones |
| GET | /posts/:id | Obtener publicación |
| GET | /posts?userId=:id | Publicaciones por usuario |
| POST | /posts | Crear publicación |
| PUT | /posts/:id | Editar publicación |
| DELETE | /posts/:id | Eliminar publicación |

JSONPlaceholder simula las operaciones de escritura.
Los registros nuevos y sus modificaciones se conservan
localmente en el navegador.

---

## Rutas de navegación

| Ruta | Página |
|------|--------|
| / | Inicio |
| /usuarios | Administración de usuarios |
| /publicaciones | Administración de publicaciones |
| /usuarios/:id | Detalle por usuario |

---

## Estructura del proyecto

```text
espacios-crm/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ImageUploader.jsx
│   │   ├── PostCard.jsx
│   │   ├── PostForm.jsx
│   │   ├── UserCard.jsx
│   │   └── UserForm.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Posts.jsx
│   │   ├── UserDetail.jsx
│   │   └── Users.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── imageStorage.js
│   │   └── storage.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── pnpm-lock.yaml
├── README.md
└── vite.config.js
```

---

## Instalación del proyecto

Requisitos previos:

- Node.js compatible con Vite.
- PNPM.
- Git.

Instalar dependencias:

```bash
pnpm install
```

Iniciar el servidor de desarrollo:

```bash
pnpm dev
```

Abrir la dirección local indicada por Vite.

---

## Comandos disponibles

```bash
pnpm install
pnpm dev
pnpm lint
pnpm build
pnpm preview
```

| Comando | Función |
|---------|---------|
| pnpm install | Instalar dependencias |
| pnpm dev | Iniciar desarrollo |
| pnpm lint | Revisar el código |
| pnpm build | Compilar para producción |
| pnpm preview | Visualizar la compilación |

---

## Control de calidad

Resultados de las verificaciones realizadas:

- ESLint: 0 errores.
- ESLint: 0 advertencias.
- Compilación de producción: exitosa.
- Módulos transformados: 37.
- Tiempo de compilación registrado: 226 ms.
- Navegación entre páginas: verificada.
- Detalle por usuario: verificado.
- Consola del navegador: sin errores visibles
  durante la revisión realizada.

---

## Publicación

- Repositorio: GitHub (pendiente de publicación).
- Hosting: Netlify (pendiente de publicación).

---

## Limitaciones

Este proyecto constituye una demostración académica.

Los usuarios, publicaciones y fotografías se almacenan
localmente en el navegador.

No incluye autenticación real, contraseñas ni una base
de datos compartida entre diferentes dispositivos.

---

## Autor

**Adolfo Keeling**

Diseñador gráfico, publicista y estudiante de desarrollo
Frontend en Kodigo.org.

Proyecto desarrollado para Oficinas Espacios.

https://oficinasespacios.netlify.app/

El Salvador, Centroamérica.

Copyright 2026 - Oficinas Espacios.