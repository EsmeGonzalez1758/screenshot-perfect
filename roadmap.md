# Backend y administración del portafolio

- [x] Diagnosticar estructura, contenido, imágenes, rutas y formulario actuales.
- [x] Conectar y verificar el proyecto Supabase existente `Esme Dev / portafolio-profesional`: conexión de lectura correcta; sin tablas públicas ni buckets existentes.
- [x] Confirmar `esmetesch@gmail.com` como correo de la única cuenta administradora.
- [x] Confirmar el destino de publicación: GitHub Pages, dentro de la carpeta del repositorio (`usuario.github.io/portafolio`).
- [x] Preparar la exportación estática: fotos y CV dentro del proyecto, `PAGES_BUILD=1`, ruta base configurable, `404.html` y `.nojekyll`.
- [ ] Conectar Git sync con GitHub y activar Pages (Settings → Pages → Source: GitHub Actions) en el repositorio real; ajustar `VITE_BASE_PATH` al nombre del repositorio.
- [ ] Explicar y aplicar el esquema, la migración de datos existentes, los permisos y las políticas RLS.
- [x] Confirmar que la cuenta administradora solo necesita acceso privado, sin perfil de cuenta adicional; el perfil público se administra por separado.
- [ ] Configurar acceso privado, sin registro público, con cierre de sesión y autorización verificada en Supabase. **Bloqueado:** crear de forma segura la cuenta `esmetesch@gmail.com` en Supabase Auth.
- [ ] Crear `/admin` con resumen y gestión de perfil, formación, experiencia, habilidades, tecnologías, proyectos y mensajes.
- [ ] Conectar las secciones públicas a los datos administrados sin cambiar su diseño.
- [ ] Activar y proteger el formulario de contacto, con validación y confirmación real.
- [ ] Configurar Storage para foto, imágenes de proyectos y CV, con validaciones y permisos.
- [ ] Probar los flujos públicos y administrativos, los accesos no autorizados y la adaptación a distintos dispositivos.
- [ ] Preparar la publicación y documentar cualquier configuración pendiente; las notificaciones por correo quedan pendientes de proveedor y credenciales.