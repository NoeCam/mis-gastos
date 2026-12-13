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

Los comandos de Git se ejecutan **fuera del contenedor**, en una terminal normal del equipo, no dentro de `docker compose exec`. 

```bash
git pull        

git add . && git commit -m "mensaje"
git push        
```

Hay que subir siempre `package-lock.json`. Al clonar el repositorio en otro equipo, las dependencias se instalan con `npm ci` dentro del contenedor.

## Uso en clase (Windows con WSL)

> **Nota:** La carpeta conectada con Github es la que está dentro del disco D con mi nombre. Tengo que hacer: 
   ```bash
   git pull
   ```

1. Copiar la carpeta public, si es que hice cambios ahí, src y tsconfig.json.
2. Pegar todo dentro de la carpeta: 
3. Arrancar el contenedor: con el archivo que nos pasó el profe que está dentro de la carpeta Angular también en el disco D con mi nombre.
4. Dentro del contenedor, instalar dependencias y servir el proyecto:

   ```bash
   npm ci
   ng serve --host 0.0.0.0 --port 4200
   ```
5. Al terminar la sesión, copiar los archivos modificados a la carpeta de la **Nota** y 
   ```bash
   git add . && git commit -m "mensaje"
   git push
   ```

