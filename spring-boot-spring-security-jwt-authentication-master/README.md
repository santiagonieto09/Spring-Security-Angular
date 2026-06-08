# Spring Boot Security — JWT Authentication

Backend **Spring Boot 3.1** con **Spring Security 6** que expone una API REST con autenticación JWT y autorización basada en roles (USER, MODERATOR, ADMIN). Diseñado para consumirse desde un frontend Angular.

## Principales características

- **Autenticación JWT**: login devuelve un token firmado con HMAC-SHA256 (válido 24h)
- **Registro de usuarios** con asignación de roles (admin, mod, user)
- **Control de acceso por roles** mediante `@PreAuthorize` en los endpoints
- **Filtro JWT** (`OncePerRequestFilter`) que intercepta cada petición y valida el token
- **Manejo de errores 401** con `AuthenticationEntryPoint` personalizado (JSON estructurado)
- **CORS configurado** para `http://localhost:4200`
- **Estadeless** (sin sesiones HTTP)
- **MySQL** como base de datos con JPA/Hibernate

## Stack técnico

| Tecnología | Versión |
|------------|---------|
| Spring Boot | 3.1.0 |
| Java | 17 |
| Spring Security | 6 |
| Spring Data JPA / Hibernate | 6 |
| JJWT (io.jsonwebtoken) | 0.11.5 |
| MySQL Connector | 8 |
| Maven | wrapper incluido |

## Estructura del proyecto

```
src/main/java/com/bezkoder/springjwt/
├── SpringBootSecurityJwtApplication.java
├── controladores/
│   ├── AuthController.java          # /api/auth (signin, signup)
│   └── TestController.java          # /api/test (all, user, mod, admin)
└── configuracionSeguridad/
    ├── accesoADatos/
    │   ├── entidades/
    │   │   ├── ERole.java           # enum: ROLE_USER, ROLE_MODERATOR, ROLE_ADMIN
    │   │   ├── Role.java            # entidad (id, name)
    │   │   └── User.java            # entidad (id, username, email, password, roles)
    │   └── repositorios/
    │       ├── RoleRepository.java
    │       └── UserRepository.java
    ├── fachada/
    │   ├── DTO/
    │   │   ├── request/
    │   │   │   ├── LoginRequestDTO.java
    │   │   │   └── SignupRequestDTO.java
    │   │   └── response/
    │   │       ├── JwtResponseDTO.java
    │   │       └── MessageResponseDTO.java
    │   └── services/
    │       ├── AuthInt.java         # interface
    │       └── AuthImpl.java        # implementación
    └── security/
        ├── jwt/
        │   ├── AuthEntryPointJwt.java    # 401 personalizado
        │   ├── AuthTokenFilter.java      # filtro JWT
        │   └── JwtUtils.java             # utilidades JWT
        ├── services/
        │   ├── UserDetailsImpl.java      # implementación UserDetails
        │   └── UserDetailsServiceImpl.java # carga de usuarios
        └── WebSecurityConfig.java        # configuración de seguridad
```

## API Endpoints

### Autenticación (`/api/auth`)

| Método | Ruta | Cuerpo | Respuesta | Descripción |
|--------|------|--------|-----------|-------------|
| POST | `/api/auth/signin` | `{ "username", "password" }` | `JwtResponseDTO` (token + datos) | Iniciar sesión |
| POST | `/api/auth/signup` | `{ "username", "email", "password", "role" }` | `MessageResponseDTO` | Registrar usuario |

### Contenido por rol (`/api/test`)

| Método | Ruta | Acceso | Descripción |
|--------|------|--------|-------------|
| GET | `/api/test/all` | Público | Contenido sin autenticación |
| GET | `/api/test/user` | USER / MODERATOR / ADMIN | Contenido para usuarios |
| GET | `/api/test/mod` | MODERATOR | Contenido para moderadores |
| GET | `/api/test/admin` | ADMIN | Contenido para administradores |

## Requisitos

- **Java 17+**
- **MySQL** corriendo en `localhost:3306`
- **Maven** (o usar `./mvnw`)

## Configuración de la base de datos

Crea una base de datos MySQL:

```sql
CREATE DATABASE bdpruebas;
```

La configuración está en `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost/bdpruebas?useSSL=false&serverTimezone=GMT&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=create
```

> `ddl-auto=create` crea las tablas automáticamente al iniciar. Para producción cambiar a `update` o `validate`.

## Insertar roles

Ejecuta estos inserts después del primer arranque (con `ddl-auto=create` las tablas se crean solas):

```sql
INSERT INTO roles(name) VALUES('ROLE_USER');
INSERT INTO roles(name) VALUES('ROLE_MODERATOR');
INSERT INTO roles(name) VALUES('ROLE_ADMIN');
```

## Ejecución

```bash
./mvnw spring-boot run
```

El servidor arranca en `http://localhost:5000`.

## Flujo de autenticación

1. **Registro**: `POST /api/auth/signup` → se crea el usuario con contraseña cifrada (BCrypt) y roles asignados
2. **Login**: `POST /api/auth/signin` → se autentica con `AuthenticationManager`, se genera un JWT y se devuelve al cliente
3. **Peticiones protegidas**: el frontend envía el JWT en el header `Authorization: Bearer <token>`
4. **Filtro JWT**: `AuthTokenFilter` extrae y valida el token, establece el contexto de seguridad
5. **Autorización**: `@PreAuthorize` en los endpoints verifica que el usuario tenga el rol requerido
