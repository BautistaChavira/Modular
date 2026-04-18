# 🐾 PetConnect - Snack Edition

Aplicación React Native completamente responsiva para amantes de mascotas.

## ✨ Características

- 📱 **100% Responsiva** - Funciona en phones, tablets y web
- 🎨 **Interfaz Moderna** - Componentes reutilizables y diseño consistente
- 🧭 **Navegación Completa** - Bottom tabs con 5 pantallas
- 💬 **Chat en Tiempo Real** - Comunicación entre usuarios
- 🔍 **Búsqueda de Amigos** - Encuentra otros amantes de mascotas
- 👤 **Perfil Personal** - Gestiona tu información
- 🐕 **Gestión de Mascotas** - Administra tus mascotas

## 🚀 Cómo usar en Snack

### Opción 1: Importar desde GitHub
1. Ve a [snack.expo.dev](https://snack.expo.dev)
2. Haz click en **"Import GitHub"**
3. Pega la URL de tu repositorio
4. ¡Listo! Se importa automáticamente

### Opción 2: Crear desde cero
1. Ve a [snack.expo.dev](https://snack.expo.dev)
2. Copia el contenido de `App.tsx`
3. Pega en el editor de Snack
4. Las dependencias se instalan automáticamente

## 📂 Estructura del Proyecto

```
frontend/
├── App.tsx                    # Componente principal
├── src/
│   ├── components/           # Componentes reutilizables
│   │   ├── ResponsiveButton.tsx
│   │   ├── Card.tsx
│   │   ├── ResponsiveTextInput.tsx
│   │   └── index.ts
│   ├── utils/               # Utilidades
│   │   ├── responsive.ts    # Lógica responsiva
│   │   ├── theme.ts         # Colores y espacios
│   │   └── index.ts
│   ├── Home.tsx             # Feed principal
│   ├── Chat.tsx             # Chat comunitario
│   ├── Buscar.tsx           # Búsqueda de usuarios
│   ├── Perfil.tsx           # Perfil de usuario
│   ├── MisMascotas.tsx      # Gestión de mascotas
│   ├── Login.tsx            # Pantalla de login
│   └── config.ts            # Configuración API
├── package.json             # Dependencias
├── snack.json              # Configuración Snack
└── app.json                # Configuración Expo
```

## 🎨 Sistema de Diseño

### Colores Principales
- **Primary**: `#646cff` (Azul)
- **Secondary**: `#f797c2` (Rosa)
- **Success**: `#12a555` (Verde)
- **Error**: `#ef4444` (Rojo)

### Componentes Disponibles
- `ResponsiveButton` - Botones adaptables
- `Card` - Tarjetas con sombras
- `ResponsiveTextInput` - Inputs validados

### Responsividad
- **Phones**: 320px - 600px
- **Tablets**: 600px+
- Tipografía escalable
- Layouts multi-columna

## 🔧 Dependencias Incluidas

```json
{
  "@expo/vector-icons": "^14.0.0",
  "@react-navigation/native": "^6.1.9",
  "expo": "~50.0.0",
  "expo-constants": "~15.4.5",
  "react-native-safe-area-context": "4.8.2"
}
```

## 🌐 API Backend

La app está configurada para usar:
```
API_URL = 'https://proyecto-backend-jsv7.onrender.com/api'
```

Para desarrollo local, cambia en `src/config.ts`

## 📱 Pantallas Disponibles

1. **🏠 Home** - Feed de posts con avatares
2. **🔍 Buscar** - Búsqueda de usuarios con filtros
3. **💬 Chat** - Chat comunitario en tiempo real
4. **👤 Perfil** - Información personal y estadísticas
5. **🐾 Mis Mascotas** - Gestión de mascotas

## 🎯 Próximos Pasos

Para mejorar la app:
- 📸 Añadir galería de fotos
- 🔔 Notificaciones push
- 🗺️ Mapa de localización
- 💾 Persistencia local
- 🔐 Autenticación real

## 📞 Soporte

- **Snack**: [snack.expo.dev](https://snack.expo.dev)
- **Expo Docs**: [docs.expo.dev](https://docs.expo.dev)
- **React Navigation**: [reactnavigation.org](https://reactnavigation.org)

---

**¡Disfruta explorando PetConnect!** 🐾✨