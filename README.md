# 🚀 TaskOS - Gestor de Tareas Full Stack

TaskOS es una aplicación moderna de gestión de tareas diseñada con una arquitectura escalable y una experiencia de usuario fluida. Permite la gestión de tareas (CRUD) en tiempo real con persistencia en base de datos.

## 🛠️ Stack Tecnológico
* **Frontend:** Next.js 14 (App Router), React, TypeScript.
* **Estilos:** Tailwind CSS (Diseño responsivo y moderno).
* **Backend (BaaS):** Supabase (PostgreSQL + API REST).
* **UX/UI:**
    * `framer-motion`: Animaciones fluidas de entrada y salida.
    * `sonner`: Sistema de notificaciones (Toasts) elegante.
    * `lucide-react`: Iconografía vectorial optimizada.

## ✨ Características
* ✅ **CRUD Completo:** Crear, Leer, Actualizar (Estado y Contenido) y Eliminar.
* ⚡ **Optimistic UI:** La interfaz reacciona instantáneamente antes de confirmar con el servidor.
* 🔒 **Seguridad:** Implementación de Row Level Security (RLS) en base de datos.
* 📱 **Dashboard Layout:** Diseño adaptable con barra lateral y métricas en tiempo real.

## 🚀 Instalación Local

1.  Clonar el repositorio:
    ```bash
    git clone [https://github.com/tu-usuario/task-os.git](https://github.com/tu-usuario/task-os.git)
    ```
2.  Instalar dependencias:
    ```bash
    npm install
    ```
3.  Configurar variables de entorno:
    * Renombra el archivo `.env.example` a `.env.local`
    * Ingresa tus credenciales de Supabase.
4.  Correr el servidor:
    ```bash
    npm run dev
    ```
