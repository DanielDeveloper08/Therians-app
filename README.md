# 🐺 Therians App

Una aplicación de red social para la comunidad therian, donde los usuarios pueden conectar con otros miembros, unirse a manadas, participar en eventos y chatear en tiempo real.

## 📋 Descripción

Therians App es una plataforma social diseñada específicamente para la comunidad therian, permitiendo a los usuarios:
- 🏠 Explorar eventos y manadas cercanas
- 👥 Unirse a manadas y conectar con otros miembros
- 💬 Chatear en tiempo real con miembros de la manada
- 📅 Crear y participar en eventos
- 👤 Personalizar su perfil con su theriotype y biografía
- 🔐 Sistema de autenticación seguro

## 🚀 Tecnologías

### Frontend
- **React 19** - Biblioteca de interfaz de usuario
- **TypeScript** - Tipado estático
- **Vite** - Herramienta de compilación y desarrollo
- **Tailwind CSS 4** - Framework de CSS utility-first
- **Motion (Framer Motion)** - Animaciones fluidas
- **Lucide React** - Iconos modernos
- **Socket.IO Client** - Comunicación en tiempo real

### Herramientas de Desarrollo
- **TSX** - Ejecución de TypeScript
- **TypeScript 5.8** - Compilador de TypeScript
- **ESLint** - Linter de código

## 📦 Instalación

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Pasos de instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd Therians-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
```bash
# Crea un archivo .env en la raíz del proyecto
cp .env.example .env
```

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173` (o el puerto que Vite asigne).

## 🛠️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo con backend incluido
- `npm run build` - Compila la aplicación para producción
- `npm run lint` - Verifica errores de TypeScript

## 📁 Estructura del Proyecto

```
Therians-app/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── layout/         # Componentes de diseño (headers, navegación)
│   │   └── ui/             # Componentes de interfaz (modales, botones)
│   ├── constants/          # Constantes de la aplicación
│   ├── hooks/              # Custom hooks de React
│   ├── lib/                # Utilidades y helpers
│   ├── services/           # Servicios de API y autenticación
│   ├── types/              # Definiciones de tipos TypeScript
│   └── views/              # Vistas principales de la aplicación
│       ├── home/           # Vista de inicio
│       ├── login/          # Autenticación y onboarding
│       ├── packs/          # Vista de manadas
│       ├── events/         # Vista de eventos
│       ├── chat/           # Chat en tiempo real
│       ├── profile/        # Perfil de usuario
│       ├── packMembers/    # Miembros de manada
│       └── memberProfile/  # Perfil de miembro
├── public/                 # Archivos estáticos
├── dist/                   # Compilación de producción
└── package.json           # Dependencias y scripts
```

## 🔧 Configuración

### Alias de Rutas
El proyecto utiliza alias `@` para importaciones absolutas:
```typescript
import { Component } from '@/components/Component';
import { useHook } from '@/hooks/useHook';
```

### Tailwind CSS
La configuración de Tailwind incluye:
- Colores personalizados de la paleta "nature"
- Utilidades personalizadas
- Responsive design
- Animaciones suaves

## 📝 Licencia

Este proyecto es privado y está en desarrollo.

## 👥 Autores

1. Daniel Asanza
2. Roy Garcia
3. Dalemberg Garcia

**Nota**: Esta aplicación está en desarrollo activo. Las características y la documentación pueden cambiar.
