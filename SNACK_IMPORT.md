# 🚀 Guía Rápida: Importar PetConnect a Snack

## Paso 1: Preparar tu repositorio en GitHub

1. **Sube tu proyecto** a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - PetConnect responsive app"
   git branch -M main
   git remote add origin https://github.com/[tu-usuario]/petconnect.git
   git push -u origin main
   ```

## Paso 2: Importar a Snack

### Opción A: Importar automáticamente
1. Ve a **[snack.expo.dev](https://snack.expo.dev)**
2. Haz click en **"Import GitHub"**
3. Pega tu URL de GitHub:
   ```
   https://github.com/[tu-usuario]/petconnect
   ```
4. Selecciona la carpeta `frontend/`
5. ¡Snack importa todo automáticamente!

### Opción B: Importar manualmente
1. Ve a **[snack.expo.dev](https://snack.expo.dev)**
2. Copia el contenido de `App.tsx`
3. Pégalo en el editor
4. Snack instala las dependencias automáticamente

## ✅ Archivos necesarios para Snack

Tu proyecto ya tiene todo lo necesario:

- ✅ `snack.json` - Configuración específica
- ✅ `.snackrc` - Dependencias para Snack
- ✅ `package.json` - Todas las dependencias
- ✅ `README_SNACK.md` - Documentación

## 🎯 ¿Qué funciona en Snack?

- ✅ **Interfaz responsiva completa**
- ✅ **Navegación entre pantallas**
- ✅ **Componentes reutilizables**
- ✅ **Sistema de temas**
- ✅ **Layout adaptativo**

## ⚠️ Limitaciones en Snack

- ❌ **Backend real** (usa datos mock)
- ❌ **Persistencia** (se reinicia al recargar)
- ❌ **APIs externas** (limitadas)

## 🔧 Para desarrollo completo

Para la versión completa con backend:
1. Clona el repo
2. `npm install`
3. `npm start`
4. Escanea QR con Expo Go

## 📱 Demo en Snack

Una vez importado, podrás:
- Ver todas las pantallas
- Probar la responsividad
- Modificar el código en tiempo real
- Compartir el link con otros

---

**¡Tu app está lista para Snack!** 🎉

¿Ya subiste a GitHub? ¿Necesitas ayuda con algún paso? 🚀