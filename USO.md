# Entorno Docker del Proyecto Final

Este documento explica qué contiene la carpeta `ProyectoFinal`, cómo usar el entorno en mi ordenador (Mac con chip M3) y cómo usarlo en clase (Windows con WSL).

## Objetivo

Trabajar con **las mismas versiones** de las herramientas en los dos equipos, sin instalar nada a mano y sin interferir con otros proyectos:

| Herramienta | Versión |
|---|---|
| Node.js | 26.13.1 |
| npm | 11.20.0 |
| Angular CLI | 22.3.0 |

Docker: aporta el entorno de ejecución.

## Estructura

```
ProyectoFinal/
├── Dockerfile      Define la imagen (versiones de Node, npm y Angular CLI)
├── compose.yaml    Define cómo se ejecuta el contenedor
├── .dockerignore   Qué no se envía a Docker al construir la imagen
├── .gitignore      Qué no se sube a GitHub
├── frontend/       Proyecto Angular
├── backend/        Reservada para el backend
└── USO.md          Este documento
```

### Dockerfile

Construye la imagen del entorno:

- Parte de la imagen oficial `node:26.13.1-bookworm`, que fija la versión de Node.
- Instala `npm@11.20.0` y `@angular/cli@22.3.0` de forma global.
- Crea el directorio de trabajo `/home/node/frontend` y ejecuta el contenedor con el usuario `node`, sin permisos de administrador.
- El contenedor queda en espera (`sleep infinity`) y se trabaja dentro de él con `docker compose exec`.

### compose.yaml

Describe el servicio `angular`:

- Construye la imagen a partir del `Dockerfile` y la llama `proyectofinal-angular:1`.
- Publica el puerto **4200** únicamente en `127.0.0.1`, es decir, solo accesible desde el propio equipo.
- Monta la carpeta local `./frontend` dentro del contenedor en `/home/node/frontend`. El código vive en el equipo, no dentro del contenedor, así que no se pierde al eliminarlo.

## Uso en mi ordenador

**Requisito:** Docker Desktop instalado y en ejecución.

### Primera vez

```bash
cd ProyectoFinal
docker compose build        # construye la imagen (arm64)
docker compose up -d        # arranca el contenedor
docker compose exec angular bash
```

Dentro del contenedor:

```bash
node -v && npm -v && ng version     # comprobar las versiones
ng new misgastos --directory . --defaults --package-manager=npm --skip-git
ng serve --host 0.0.0.0 --port 4200
```

<http://localhost:4200> en el navegador para ver el proyecto
Ctrl+C detiene el servidor.

`--skip-git` evita que Angular cree un repositorio Git dentro de `frontend/`. El repositorio es único y está en la raíz de `ProyectoFinal/`.

### Uso diario

```bash
docker compose up -d
docker compose exec angular bash
ng serve --host 0.0.0.0 --port 4200
```

Al terminar: `docker compose stop` (detiene el contenedor y conserva los archivos).

### Sincronizar con GitHub

Los comandos de Git se ejecutan **fuera del contenedor**, en una terminal normal del equipo, no dentro de `docker compose exec`. Ahí está la identidad de Git y las credenciales de GitHub, y el contenedor es desechable: lo que se configure dentro se pierde al recrearlo.

```bash
git pull        # al empezar
git add . && git commit -m "mensaje"
git push        # al terminar
```

Si Git pide identidad, se configura solo para este repositorio (sin `--global`):

```bash
git config user.name "Nombre"
git config user.email "correo"
```

Hay que subir siempre `package-lock.json`. Al clonar el repositorio en otro equipo, las dependencias se instalan con `npm ci` dentro del contenedor.

## Uso en clase (Windows con WSL)

> **Nota:** esta parte depende de cómo esté configurado el equipo del aula y no se ha probado todavía. Los puntos marcados con ⚠ hay que comprobarlos en clase.

En el aula ya existe un entorno Docker propio, que se arranca con `Angular-Aula.cmd`. Ese entorno funciona sobre una distribución WSL llamada `DebianDWCC`, con Docker instalado dentro. El entorno de este proyecto es independiente y se puede ejecutar en esa misma distribución.

1. Abrir una terminal de `DebianDWCC` (por ejemplo, desde VS Code con **WSL: DebianDWCC**).
2. Clonar el repositorio dentro de la distribución (no en una carpeta de Windows, para que sea rápido):

   ```bash
   cd ~
   git clone https://github.com/NoeCam/mis-gastos ProyectoFinal
   cd ProyectoFinal
   ```

3. Construir y arrancar el contenedor:

   ```bash
   sudo docker compose build
   sudo docker compose up -d
   sudo docker compose exec angular bash
   ```

4. Dentro del contenedor, instalar dependencias y servir el proyecto:

   ```bash
   npm ci
   ng serve --host 0.0.0.0 --port 4200
   ```

   Después se abre <http://localhost:4200> en el navegador de Windows.

5. Al terminar la sesión, subir los cambios con `git push`, ejecutado en `DebianDWCC` fuera del contenedor. Al ser un equipo sin identidad configurada, hay que fijarla para este repositorio con `git config user.name` y `git config user.email` (sin `--global`). Los datos de `DebianDWCC` se pierden si el equipo se limpia con la opción 7 del lanzador.

### Puntos a comprobar en clase

- ⚠ **Acceso a Docker Hub.** `docker compose build` descarga la imagen `node:26.13.1-bookworm`. Si la red del aula lo bloquea, habrá que llevar la imagen ya construida para la arquitectura de esos equipos (amd64), exportada con `docker image save` y cargada con `docker image load`.
- ⚠ **Acceso a GitHub y a npm** desde la red del aula, para `git clone` y `npm ci`.
- ⚠ **Docker en marcha** en `DebianDWCC`. El lanzador lo arranca con la opción 3. Si no, `sudo service docker start`.
- ⚠ **Equipos compartidos:** no dejar guardada la sesión de GitHub. Usar un token con permisos mínimos y cerrar sesión al terminar.
- ⚠ **Arquitectura.** Mi Mac usa arm64 y los equipos del aula, previsiblemente, x64 (amd64). No se puede copiar la imagen de un equipo al otro. Se construye en cada uno, o se genera expresamente con `docker buildx build --platform linux/amd64`.

## Resumen

| | Casa (Mac M3) | Clase (Windows + WSL) |
|---|---|---|
| Código | GitHub | GitHub |
| Entorno | Docker Compose | Docker Compose (en `DebianDWCC`) |
| Arquitectura | arm64 | amd64 |
| Comandos | `docker compose ...` | `sudo docker compose ...` |
