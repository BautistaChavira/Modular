# 📱 PetConnect - Frontend

Aplicación React Native con Expo para conectar amantes de mascotas.

## 🎨 Mejoras Recientes

### Interfaz Responsiva Completa ✅

La aplicación ahora es **completamente responsiva** y se adapta a cualquier tamaño de pantalla:

#### Dispositivos Soportados:
- 📱 **Phones** (320px - 480px): Diseño mobile optimizado
- 📱 **Large Phones** (480px - 600px): Layout expandido
- 📱 **Tablets** (600px+): Diseño multi-columna

#### Características de Responsividad:
- ✅ Tipografía escalable según el dispositivo
- ✅ Espacios adaptativos (padding/margin)
- ✅ Layouts flexibles con multi-columna para tablets
- ✅ Botones y componentes redimensionables
- ✅ Compatibilidad con orientación portrait y landscape

### 🎯 Sistema Modular de Componentes

Nuevos componentes reutilizables:

#### 1. **ResponsiveButton**
```tsx
<ResponsiveButton
  title="Click me"
  onPress={() => {}}
  variant="primary"           // 'primary' | 'secondary' | 'outline' | 'danger'
  size="medium"               // 'small' | 'medium' | 'large'
  fullWidth={true}
  disabled={false}
/>
```

#### 2. **Card**
```tsx
<Card 
  variant="default"           // 'default' | 'elevated' | 'outlined'
  paddingSize="medium"        // 'small' | 'medium' | 'large'
>
  {/* Contenido */}
</Card>
```

#### 3. **ResponsiveTextInput**
```tsx
<ResponsiveTextInput
  label="Username"
  placeholder="Enter username"
  value={value}
  onChangeText={setValue}
  error={errorMessage}
  helpText="Help text goes here"
/>
```

### 🎨 Sistema de Temas Consistente

**Colores y Espacios**:
- Paleta de colores primarios y secundarios
- Sistema de sombras consistente
- Espacios (padding) estandarizados
- Tamaños de fuente escalables

Archivo: `src/utils/theme.ts`

### 📐 Utilidades de Responsividad

**Hook personalizado**:
```tsx
const { 
  width, 
  height, 
  deviceType,      // 'phone' | 'large' | 'tablet'
  styles,          // Estilos escalados
  isPortrait,
  isTablet,
  isPhone 
} = useResponsiveDimensions();
```

Archivo: `src/utils/responsive.ts`

---

## 📂 Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/
│   │   ├── ResponsiveButton.tsx       # Botón adaptable
│   │   ├── Card.tsx                   # Tarjeta reutilizable
│   │   ├── ResponsiveTextInput.tsx    # Input responsivo
│   │   └── index.ts
│   ├── utils/
│   │   ├── responsive.ts              # Lógica de responsividad
│   │   ├── theme.ts                   # Colores y espacios
│   │   └── index.ts
│   ├── Home.tsx                       # Feed principal
│   ├── Chat.tsx                       # Chat mejorado
│   ├── Buscar.tsx                     # Búsqueda de amigos
│   ├── Perfil.tsx                     # Perfil de usuario
│   ├── MisMascotas.tsx                # Galería de mascotas
│   ├── Login.tsx                      # Pantalla de login
│   └── config.ts                      # Configuración API
├── App.tsx                            # Componente raíz
├── app.json                           # Config de Expo
├── package.json
├── tsconfig.json
└── README.md                          # Este archivo
```

---

## 🚀 Instalación y Ejecución

### Instalación

```bash
cd frontend
npm install
```

### Ejecutar en Desarrollo

```bash
# Expo interactivo
npm start

# Solo Android
npm run android

# Solo iOS
npm run ios

# Web
npm run web
```

### Conectar Celular

1. Abre **Expo Go** en tu celular
2. Escanea el **código QR** de la terminal
3. ¡Espera a que cargue!

📖 **Guía completa**: Ver `../GUIA_EXPO.md`

---

## 🎯 Mejoras Implementadas

### Pantalla de Login
- ✅ Validación de formularios
- ✅ Diseño centrado y responsivo
- ✅ Tarjeta (Card) con shadow
- ✅ Información de características

### Pantalla Home (Feed)
- ✅ Posts con avatares
- ✅ Acciones (like, comentar, compartir)
- ✅ Pull-to-refresh
- ✅ Multi-columna en tablets
- ✅ Estado de carga

### Pantalla Buscar
- ✅ Búsqueda de usuarios
- ✅ Tarjetas de usuario con estado
- ✅ Botones de acción (Agregar/Ver Perfil)
- ✅ Multi-columna en tablets
- ✅ Indicadores de estado (online/offline)

### Pantalla Chat
- ✅ Burbujas de chat diferenciadas
- ✅ Timestamps en mensajes
- ✅ Input con envío
- ✅ Scroll invertido
- ✅ Pull-to-refresh

### Pantalla Perfil
- ✅ Avatar grande
- ✅ Estadísticas (posts, amigos, mascotas)
- ✅ Información detallada
- ✅ Switchers de preferencias
- ✅ Botones de acción

### Pantalla Mis Mascotas
- ✅ Tarjetas de mascotas mejoradas
- ✅ Información de vacunación
- ✅ Emojis como iconos
- ✅ Botones de editar/detalles
- ✅ Multi-columna en tablets

---

## 🔧 Configuración de Colores

**src/utils/theme.ts**:

```ts
export const Colors = {
  primary: '#646cff',
  secondary: '#f797c2',
  success: '#12a555',
  error: '#ef4444',
  // ... más colores
};
```

---

## 📦 Dependencias Principales

```json
{
  "react": "18.2.0",
  "react-native": "0.73.6",
  "expo": "~50.0.0",
  "@react-navigation/native": "^6.1.9",
  "@react-navigation/bottom-tabs": "^6.5.20"
}
```

---

## 🎨 Tipografía Escalable

Los tamaños de fuente se adaptan automáticamente:

| Dispositivo | Phone Base | Large | Tablet |
|-----------|-----------|-------|--------|
| Display (24px) | 24px | 28.8px | 33.6px |
| Heading (20px) | 20px | 24px | 28px |
| Body (14px) | 14px | 16.8px | 19.6px |
| Small (12px) | 12px | 14.4px | 16.8px |

---

## 🌐 Integración con Backend

API URL: `https://proyecto-backend-jsv7.onrender.com/api`

Endpoints esperados:
- `POST /login` - Autenticación
- `GET /posts` - Obtener posts
- `GET /search-users` - Buscar usuarios
- `GET /messages` - Obtener mensajes
- `POST /send-message` - Enviar mensaje

---

## 📱 Tamaños de Pantalla Soportados

### Phones (base)
- Small: 320x480 (iPhone SE)
- Standard: 375x667 (iPhone 8)
- Large: 414x896 (iPhone 11)

### Tablets
- iPad Mini: 768x1024
- iPad Standard: 1024x1366
- Android Tablet: Variable

---

## 🚨 Troubleshooting

### App no carga
```bash
npm install
npm start -c  # Limpia caché
```

### Errores de importación
Asegúrate de estar usando las rutas correctas con `@` o rutas relativas

### Performance lento
- Reduce el número de renders innecesarios
- Usa `React.memo()` para componentes listados
- Optimiza imágenes

---

## 📚 Próximos Pasos

1. **Autenticación**: Implementar JWT tokens
2. **Persistencia**: AsyncStorage para datos locales
3. **Imágenes**: Soporte para fotos de mascotas
4. **Mapas**: Localización de amigos cercanos
5. **Notificaciones**: Push notifications reales

---

## 📞 Soporte

Para problemas específicos de Expo:
- [Documentación Oficial](https://docs.expo.dev/)
- [Foro de Comunidad](https://forums.expo.dev/)

Para problemas del proyecto:
- Revisa los logs con `npm start`
- Limpia caché: `npm start -c`
- Reinstala: `rm -rf node_modules && npm install`

---

**Versión**: 1.0.0  
**Última actualización**: Abril 2026  
**Estado**: ✅ Completamente Responsiva
