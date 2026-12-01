# 🚀 Guía de Despliegue en cPanel

## 📋 Pasos para Subir la Aplicación a cPanel

### 1. **Preparar el Build de Producción**

```bash
# En tu terminal local, dentro de la carpeta frontend:
cd frontend
npm run build
```

### 2. **Configurar Variables de Entorno**

Antes del build, edita el archivo `.env.production`:

```env
# Reemplaza "tudominio.com" con tu dominio real
VITE_API_URL=https://tudominio.com/api
VITE_API_UPLOADS=https://tudominio.com
VITE_CLOUDINARY_CLOUD_NAME=dvcivmg4z
```

### 3. **Archivos a Subir a cPanel**

#### **Frontend (Carpeta `public_html`):**
- Sube TODO el contenido de la carpeta `dist/` a `public_html/`
- El archivo `.htaccess` ya está incluido en `public/`

#### **Backend (Carpeta fuera de `public_html`):**
- Sube la carpeta `backend/` completa a una carpeta privada (ej: `backend_app/`)
- Instala dependencias: `npm install --production`

### 4. **Configuración del Backend en cPanel**

#### **Variables de Entorno del Backend:**
Crea un archivo `.env` en la carpeta del backend:

```env
# Base de datos
MONGODB_URI=mongodb://localhost:27017/sotram_db
# O tu URI de MongoDB Atlas si usas cloud

# JWT
JWT_SECRET=tu_jwt_secret_super_seguro

# Cloudinary
CLOUDINARY_CLOUD_NAME=dvcivmg4z
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret

# Email (si usas nodemailer)
EMAIL_HOST=smtp.tudominio.com
EMAIL_PORT=587
EMAIL_USER=noreply@tudominio.com
EMAIL_PASS=tu_password

# Puerto
PORT=3000

# CORS
FRONTEND_URL=https://tudominio.com
```

#### **Iniciar el Backend:**
```bash
# En la carpeta del backend
npm run build
npm start
```

### 5. **Configuración de Subdominios (Opcional)**

Si quieres usar `api.tudominio.com` para el backend:

1. Crea un subdominio en cPanel
2. Apunta el subdominio a la carpeta del backend
3. Actualiza las variables de entorno:

```env
VITE_API_URL=https://api.tudominio.com
VITE_API_UPLOADS=https://api.tudominio.com
```

### 6. **Verificaciones Post-Despliegue**

#### ✅ **Checklist:**
- [ ] El sitio carga correctamente en `https://tudominio.com`
- [ ] Las rutas de React funcionan (ej: `/nosotros`, `/rutas`)
- [ ] Las imágenes se cargan desde Cloudinary
- [ ] El login/logout funciona
- [ ] Las APIs responden correctamente
- [ ] Los formularios (PQRS, Trabajo) funcionan
- [ ] La subida de archivos funciona

### 7. **Solución de Problemas Comunes**

#### **Error 404 en rutas de React:**
- Verifica que el archivo `.htaccess` esté en `public_html/`
- Asegúrate que mod_rewrite esté habilitado

#### **Error de CORS:**
- Verifica la configuración de CORS en el backend
- Asegúrate que `FRONTEND_URL` sea correcta

#### **Imágenes no cargan:**
- Verifica las variables de Cloudinary
- Revisa que las URLs de las imágenes sean correctas

#### **API no responde:**
- Verifica que el backend esté corriendo
- Revisa los logs del servidor
- Confirma que `VITE_API_URL` apunte al backend correcto

### 8. **Optimizaciones Adicionales**

#### **Caché y Compresión:**
El archivo `.htaccess` ya incluye:
- ✅ Compresión GZIP
- ✅ Caché de archivos estáticos
- ✅ Headers de seguridad

#### **SSL/HTTPS:**
- Activa SSL en cPanel
- Fuerza HTTPS para mayor seguridad

### 9. **Monitoreo**

#### **Logs a Revisar:**
- Logs de acceso de Apache
- Logs de error de Apache  
- Logs de la aplicación Node.js
- Logs de la base de datos

---

## 🔧 **Comandos Útiles**

```bash
# Build optimizado para producción
npm run build

# Verificar el build localmente
npm run preview

# Limpiar caché de npm
npm cache clean --force

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

## 📞 **Soporte**

Si encuentras problemas durante el despliegue, revisa:
1. Los logs del servidor
2. La consola del navegador (F12)
3. Las variables de entorno
4. La configuración de CORS

¡Tu aplicación está lista para producción! 🎉