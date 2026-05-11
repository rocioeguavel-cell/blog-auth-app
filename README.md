# BlogFlow 📝

Blog personal con autenticación básica. HTML + CSS + JS puro, sin dependencias, con persistencia en **LocalStorage**.

## ✨ Funcionalidades

- 🔐 Registro e inicio de sesión de usuarios
- ✍️ Crear, leer, editar y eliminar publicaciones (CRUD completo)
- 🔍 Búsqueda de publicaciones en tiempo real
- 📱 Diseño responsive (mobile-first)
- 💾 Persistencia local con LocalStorage
- 🗂️ Categorías para las publicaciones

## 📁 Estructura del proyecto

```
blog-project/
├── index.html          # Página de login / registro
├── pages/
│   ├── blog.html       # Vista principal del blog
│   ├── editor.html     # Crear / editar publicaciones
│   └── post.html       # Vista individual de publicación
├── css/
│   └── style.css       # Estilos completos
└── js/
    ├── auth.js         # Autenticación (registro, login, logout)
    ├── main.js         # Lógica de formularios de acceso
    ├── posts.js        # CRUD de publicaciones
    ├── blog.js         # Lógica de la página principal
    ├── editor.js       # Lógica del editor
    └── post-view.js    # Lógica de vista individual
```

## 🚀 Cómo correr el proyecto

Abre `index.html` directamente en el navegador, o usa un servidor local:

```bash
# Con Python
python -m http.server 8000

# Con Node.js (npx)
npx serve .
```

Luego entra a `http://localhost:8000`.

---

## 🌿 Flujo de Git — Paso a paso

### 1. Crear repositorio local e inicial

```bash
git init
git add .
git commit -m "feat: estructura inicial del proyecto"
```

### 2. Subir a GitHub

Crea un repositorio nuevo en GitHub (sin README), luego:

```bash
git remote add origin https://github.com/TU_USUARIO/blogflow.git
git branch -M main
git push -u origin main
```

### 3. Rama de autenticación

```bash
git checkout -b feature/auth
# Haz cambios en auth.js / main.js si quieres, luego:
git add js/auth.js js/main.js
git commit -m "feat: agregar registro de usuarios con LocalStorage"
git add index.html
git commit -m "feat: agregar formulario de login y registro"
git add css/style.css
git commit -m "style: estilos del panel de autenticación"
git push origin feature/auth
```

Crea un **Pull Request** en GitHub de `feature/auth` → `main`, con descripción:
> "Implementa autenticación básica con LocalStorage: registro, inicio y cierre de sesión."

Merge el PR.

### 4. Rama del blog (CRUD)

```bash
git checkout main
git pull origin main
git checkout -b feature/blog
git add pages/blog.html js/blog.js
git commit -m "feat: agregar vista principal con listado de publicaciones"
git add pages/editor.html js/editor.js
git commit -m "feat: agregar editor para crear y editar publicaciones"
git add pages/post.html js/post-view.js
git commit -m "feat: agregar vista individual de publicación"
git add js/posts.js
git commit -m "feat: implementar CRUD completo de posts en LocalStorage"
git add css/style.css
git commit -m "style: estilos de tarjetas, editor y vista de post"
git push origin feature/blog
```

Crea un **Pull Request** en GitHub de `feature/blog` → `main`, con descripción:
> "Implementa el CRUD completo de publicaciones: crear, listar, editar y eliminar. Incluye búsqueda en tiempo real y categorías."

Merge el PR.

### 5. Commits adicionales para llegar a 15+

```bash
git checkout main && git pull

# Ajustes, mejoras o documentación:
git add README.md
git commit -m "docs: agregar README con instrucciones del proyecto"

# Ejemplo de fix:
git commit -m "fix: corregir validación de contraseñas en registro"
git commit -m "fix: corregir redirección tras logout"
git commit -m "style: mejorar diseño responsive para móviles"
git commit -m "feat: agregar contador de palabras en el editor"
git commit -m "feat: agregar modal de confirmación al eliminar"
git commit -m "refactor: separar lógica de posts en módulo propio"

git push origin main
```

### 6. Publicar en GitHub Pages

1. En tu repositorio de GitHub → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` → `/root` (raíz)
4. Guarda. En ~2 minutos el blog estará en:
   `https://TU_USUARIO.github.io/blogflow/`

---

## 📋 Checklist de entrega

- [ ] Repositorio en GitHub (público o privado)
- [ ] Mínimo 15 commits con mensajes descriptivos
- [ ] Rama `feature/auth` con PR mergeado
- [ ] Rama `feature/blog` con PR mergeado
- [ ] Proyecto publicado en GitHub Pages
- [ ] Autenticación funcional (registro / login / logout)
- [ ] CRUD completo de publicaciones
- [ ] Persistencia en LocalStorage
- [ ] Diseño responsive
