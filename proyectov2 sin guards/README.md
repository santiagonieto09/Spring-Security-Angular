# Proyectov2 — Frontend Angular con JWT y Roles

Aplicación **Angular 17** (standalone components) que consume una API REST Spring Boot con autenticación JWT y autorización basada en roles (USER, MODERATOR, ADMIN).

## Principales características

- **Registro de usuarios** con selección de roles (checkboxes: `user`, `mod`, `admin`)
- **Login** con JWT: el token se almacena en `sessionStorage`
- **Interceptor HTTP** que añade automáticamente el `Bearer token` a cada petición
- **Protección de rutas** mediante dos guardas:
  - `authGuard` — redirige a `/login` si el usuario no ha iniciado sesión
  - `roleGuard` — restringe el acceso según el rol del usuario
- **Paneles por rol**:
  - `/user` — accesible para USER, MODERATOR y ADMIN
  - `/mod` — solo para MODERATOR
  - `/admin` — solo para ADMIN
- **Perfil de usuario** (`/profile`) con información del usuario logueado
- **Event bus** para comunicación entre componentes (ej. cierre de sesión)
- **UI con Bootstrap 5** y diseño responsive
- **Componentes standalone** (sin `NgModule`)
- **SSR** habilitado con Angular Universal (`@angular/ssr`)

## Stack técnico

| Tecnología | Versión |
|------------|---------|
| Angular | 17 |
| TypeScript | ~5.2 |
| Bootstrap | 5.3 |
| RxJS | ~7.8 |
| Express | ^4.18 |

## Requisitos

- Node.js 18+
- Backend Spring Boot corriendo en `http://localhost:5000`

## Instalación

```bash
npm install
```

## Ejecución

```bash
ng serve
```

Navegar a `http://localhost:4200/`.

## Estructura del proyecto

```
src/app/
├── board-admin/         # Panel de administrador
├── board-moderator/     # Panel de moderador
├── board-user/          # Panel de usuario
├── guards/              # AuthGuard + RoleGuard
├── home/                # Página pública
├── interceptors/        # HttpInterceptor (JWT)
├── login/               # Formulario de inicio de sesión
├── menu/                # Barra de navegación dinámica
├── models/              # Clases de modelo (EventData)
├── profile/             # Perfil del usuario
├── register/            # Registro con selección de roles
└── services/            # Auth, Storage, User, EventBus
```

## Endpoints de la API (backen esperado)

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/signin` | Iniciar sesión |
| POST | `/api/auth/signup` | Registrar usuario |
| POST | `/api/auth/signout` | Cerrar sesión |
| GET | `/api/test/all` | Contenido público |
| GET | `/api/test/user` | Contenido para USER |
| GET | `/api/test/mod` | Contenido para MODERATOR |
| GET | `/api/test/admin` | Contenido para ADMIN |
