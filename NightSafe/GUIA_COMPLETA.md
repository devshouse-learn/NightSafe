# 🌙 NightSafe - Guía Completa de Uso

## ¿Qué es NightSafe?

**NightSafe** es una aplicación móvil web de seguridad nocturna diseñada para proteger a personas que caminan solas en la noche en Ibagué. Cuenta con ubicación en tiempo real, botón SOS inteligente, y mapa interactivo de estaciones de policía y zonas seguras.

---

## 🚀 Inicio Rápido (3 minutos)

### 1. Instalar y Ejecutar

```bash
cd /Users/macmini/Documents/Devshouse/NightSafe
npm start
```

### 2. Abrir en Navegador

```
http://localhost:3000
```

### 3. Crear Cuenta o Usar como Invitado

- **Registrarse**: email, contraseña, nombre, teléfono
- **Invitado**: sin datos necesarios

### 4. Agregar Contacto de Emergencia

- Dashboard → "Contactos de Emergencia" → "+ Agregar"
- Nombre, Relación, Teléfono

### 5. ¡Listo!

Ya puedes usar todas las funciones.

---

## 📱 Funciones Principales

### 🆘 Botón SOS

**¿Cómo usar?**

1. Presiona el botón 🆘 (esquina inferior derecha)
2. Aparece una ventana pidiendo confirmación
3. Confirma que deseas activar la emergencia
4. Se activa automáticamente:
   - 📍 Tu ubicación se comparte en vivo
   - 🎥 Audio y video comienzan a grabar
   - 📞 Alertas se envían a tus contactos
   - 📡 Alarma sonora + vibración

**¿Cuándo usarlo?**

- En caso de emergencia real
- Si te sientes en peligro
- Si necesitas ayuda inmediata

**¿Para qué sirve?**

- Alertar a tus familiares automáticamente
- Grabar evidencia de lo que sucede
- Compartir tu ubicación exacta
- Llamar atención de otras personas

---

### 📍 Ubicación en Tiempo Real

**¿Cómo funciona?**

- Se obtiene tu ubicación cada 5 segundos
- Se muestra en el mapa en tiempo real
- Se guarda un historial de ruta

**¿Dónde verla?**

1. Dashboard → "Ubicación" (estadísticas)
2. Mapa → punto azul = tu posición
3. Se actualiza automáticamente

**Información que ves:**

- Latitud y Longitud
- Precisión de ubicación (±metros)
- Hora actual

---

### 🗺️ Mapa Interactivo

**¿Qué puedes ver?**

| Símbolo | Significado | Color |
|---------|------------|-------|
| 🔵 | Tu ubicación actual | Azul |
| 🚓 | Estaciones de policía | Rojo |
| ✓ | Zonas seguras | Verde |
| ⚠️ | Zonas peligrosas (SOS activo) | Naranja/Rojo |

**¿Cómo usar?**

1. Ve a "🗺️ Mapa"
2. Usa los filtros superiores para ver solo lo que quieres
3. Haz clic en cualquier marcador para detalles
4. Panel izquierdo muestra policía más cercana

**Filtros disponibles:**

- 🗺️ Todo - Ver todos los marcadores
- 🚓 Policía - Solo estaciones de policía
- ✓ Seguras - Solo zonas seguras
- ⚠️ Riesgo - Solo zonas peligrosas (cuando SOS está activo)

**Información de Estaciones de Policía:**

- Nombre completo
- Dirección exacta
- Número de teléfono
- Distancia desde tu ubicación
- Tiempo aproximado caminando
- Botón para llamar directo

---

### 👥 Contactos de Emergencia

**¿Por qué son importantes?**

Son las personas que recibirán alertas cuando actives SOS.

**¿Cómo agregarlos?**

1. Dashboard → "Contactos de Emergencia"
2. Clic en "+ Agregar"
3. Completa:
   - **Nombre**: Ej: Mamá, Papá, Hermana
   - **Relación**: Familia, Amigo, Pareja, Otro
   - **Teléfono**: +57 300 123 4567
4. Clic en "✓ Agregar Contacto"

**¿Cuántos puedo agregar?**

- Sin límite
- Mínimo 1 para usar SOS
- Se recomienda 3-5

**¿Qué información ven mis contactos?**

- Tu ubicación exacta
- Hora del incidente
- Audio/video del SOS

---

### 👤 Autenticación

**Tres opciones:**

#### 1. Registrarse (Recomendado)

- Seguro y permanente
- Datos guardados en tu dispositivo
- Fácil de recordar

**Información necesaria:**
- Nombre completo
- Email
- Teléfono
- Contraseña (mínimo 6 caracteres)

#### 2. Iniciar Sesión

- Usa tu email y contraseña
- Recupera tu cuenta y contactos

#### 3. Modo Invitado

- Sin registrarse
- Usa la app completa
- No se guardan datos
- Perfecto para probar

---

### 📊 Dashboard

**¿Qué ves aquí?**

**Encabezado:**
- Tu nombre
- Mensaje de seguridad

**Estadísticas en vivo:**
- 📍 Ubicación actual
- 📡 Estado del seguimiento
- 👥 Cantidad de contactos
- 🆘 Historial de SOS

**Gestión de Contactos:**
- Ver todos tus contactos
- Agregar nuevos
- Eliminar los que no necesites
- Llamar directamente

**Historial SOS:**
- Fecha y hora de cada evento
- Ubicación donde ocurrió
- Cantidad de contactos notificados

**Consejos de Seguridad:**
- Tips para caminar seguro
- Recomendaciones prácticas
- Información de emergencia

---

## 🔐 Seguridad y Privacidad

### ¿Mis datos son seguros?

**SÍ, completamente:**

- ✅ Se guardan SOLO en tu dispositivo
- ✅ NO se envían a ningún servidor externo
- ✅ NO hay sincronización en nube
- ✅ NO hay empresa recolectando datos
- ✅ NO hay publicidad ni rastreo

### ¿Quién ve mi ubicación?

**SOLO las personas que especifiques:**

- Tus contactos de emergencia (cuando activas SOS)
- Nadie más puede ver tu ubicación
- Puedes eliminar contactos en cualquier momento

### ¿Cómo se almacenan mis datos?

**En LocalStorage (almacenamiento local del navegador):**

- Encriptación básica de contraseña
- Datos locales sin sincronización
- Se borran si limpias caché del navegador
- Recomendación: usar HTTPS en producción

---

## 📞 Números de Emergencia

| Servicio | Teléfono | Cuándo |
|----------|----------|--------|
| 🚨 Policía | 123 | Emergencia policial |
| 🚑 Ambulancia | 125 | Emergencia médica |
| 🔥 Bomberos | 119 | Incendio o emergencia |
| 📞 Defensa Ciudadano | 147 | Derechos vulnerados |

---

## 💡 Consejos de Seguridad Nocturna

### ✅ ANTES DE SALIR

1. **Carga completamente tu teléfono**
   - Lleva batería externa si es posible
   - Asegúrate que la app esté abierta

2. **Avisa dónde vas**
   - Comparte tu ubicación con alguien
   - Especifica a qué hora llegarás

3. **Revisa tu ruta**
   - Usa el mapa de NightSafe
   - Evita zonas rojas (peligrosas)
   - Elige calles bien iluminadas

4. **Verifica contactos de emergencia**
   - Asegúrate que tengas al menos uno
   - Que la información sea correcta

### ✅ MIENTRAS CAMINAS

1. **Mantén el teléfono a mano**
   - Botón SOS siempre accesible
   - Listo para emergencia

2. **Camina con confianza**
   - Paso firme
   - Cabeza en alto
   - Parece menos vulnerable

3. **Confía en tu instinto**
   - Si algo se siente mal, es señal
   - Better safe than sorry

4. **Evita distracciones**
   - No uses auriculares
   - Mira de vez en cuando el mapa
   - Mantén el teléfono visible

5. **Camina en compañía si es posible**
   - Solicita acompañante
   - Dos personas son más seguras

### ✅ EN CASO DE EMERGENCIA

1. **Presiona SOS** (si es posible)
2. **Llama a policía** (123)
3. **Dirige a zona segura**
   - Comercio abierto
   - Que haya gente
   - Bien iluminado
4. **Avisa a alguien de confianza**
5. **NO resistas** (tu vida es lo más importante)

---

## ⚙️ Configuración del Dispositivo

### Permisos Necesarios

Cuando abras NightSafe por primera vez, se pedirán permisos:

1. **Ubicación (GPS)**
   - Necesario para saber dónde estás
   - Se usa SOLO cuando la app está abierta

2. **Micrófono**
   - Para grabar audio en SOS
   - Se accede SOLO durante la grabación

3. **Cámara**
   - Para grabar video en SOS
   - Se accede SOLO durante la grabación

### ¿Cómo dar permisos?

**Navegador te pedirá:**
- Acepta todo para máxima funcionalidad
- Puedes rechazar, pero algunas características no funcionarán

**En el teléfono:**
- Configuración → Privacidad → Permisos
- Busca el navegador (Chrome, Safari, etc.)
- Activa: Ubicación, Micrófono, Cámara

---

## 🐛 Solución de Problemas

### "No funciona la ubicación"

**Soluciones:**

1. ✅ Verifica que GPS esté activado
2. ✅ Recarga la página
3. ✅ Cierra y abre la app
4. ✅ Borra caché del navegador
5. ✅ Prueba en otro navegador

### "No puedo agregar contactos"

**Soluciones:**

1. ✅ Completa todos los campos
2. ✅ Verifica número de teléfono correcto
3. ✅ Recarga la página
4. ✅ Borra caché

### "El botón SOS no funciona"

**Soluciones:**

1. ✅ Agrega al menos 1 contacto primero
2. ✅ Recarga la página
3. ✅ Verifica conexión a Internet
4. ✅ Activa GPS

### "El mapa no carga"

**Soluciones:**

1. ✅ Verifica conexión a Internet
2. ✅ Recarga la página
3. ✅ Limpia caché del navegador
4. ✅ Prueba en incógnito
5. ✅ Usa otro navegador

### "Olvidé mi contraseña"

**Solución:**

- Por ahora no hay recuperación
- Limpia caché y registrate de nuevo
- En futuro: agregar recuperación por email

---

## 📱 Compatibilidad

### Navegadores Recomendados

| Navegador | Versión | Estado |
|-----------|---------|--------|
| Chrome | 90+ | ✅ Excelente |
| Firefox | 88+ | ✅ Excelente |
| Safari | 14+ | ✅ Excelente |
| Edge | 90+ | ✅ Excelente |
| Opera | 76+ | ✅ Bueno |

### Dispositivos

- ✅ Computadora (Windows, Mac, Linux)
- ✅ Tablet (iPad, Android)
- ✅ Móvil (iPhone, Android)
- ✅ Cualquier tamaño de pantalla

---

## 🎯 Casos de Uso

### Caso 1: Llegar Seguro a Casa

**Escenario:**
Salesubiste tarde del trabajo y necesitas llegar a casa seguro.

**¿Qué hacer?**

1. Abre NightSafe
2. Comparte tu ubicación con tu familia
3. Mantén SOS a la mano
4. Revisa el mapa regularmente
5. Evita zonas rojas
6. Llama cuando llegues

### Caso 2: Salida Nocturna

**Escenario:**
Vas a una fiesta o evento en la noche.

**¿Qué hacer?**

1. Agrupa a tus amigos
2. Comparte ubicación con alguien
3. Verifica zonas seguras en mapa
4. Ten SOS listo
5. Camina en grupo

### Caso 3: Emergencia Real

**Escenario:**
Alguien te acosa o amenaza.

**¿Qué hacer?**

1. **PRESIONA SOS INMEDIATAMENTE**
2. Tus contactos reciben alerta
3. Audio/video comienzan a grabar
4. **LLAMA A POLICÍA: 123**
5. Ve a zona segura cercana
6. Espera ayuda

---

## ❓ Preguntas Frecuentes

**P: ¿Funciona sin Internet?**
R: La app sí, pero el mapa y ubicación precisa necesitan Internet.

**P: ¿Funciona en WiFi?**
R: Sí, GPS funciona también con WiFi (menos preciso).

**P: ¿Se puede compartir la ubicación en vivo?**
R: Solo cuando activas SOS. Se envía a tus contactos.

**P: ¿Qué pasa si pierdo el teléfono?**
R: Tus datos desaparecen (no sincronizamos en nube).

**P: ¿Puedo recuperar mi cuenta?**
R: No por ahora. Registrate nuevamente.

**P: ¿Funciona sin permisos?**
R: Parcialmente. Se pierden ubicación y grabación.

**P: ¿Cobran por usar?**
R: No, es completamente GRATIS.

**P: ¿Se vende mi información?**
R: No, todo es privado y local.

---

## 🚀 Próximas Mejoras

- [ ] Recuperación de contraseña
- [ ] Sincronización en nube
- [ ] SMS/WhatsApp alertas
- [ ] Notificaciones push
- [ ] Análisis de rutas seguras
- [ ] Comunidad de usuarios
- [ ] Modo oscuro completo
- [ ] Múltiples idiomas

---

## 📞 Soporte

Para reportar problemas:

1. Documenta qué sucedió
2. Captura de pantalla si es posible
3. Describe los pasos para reproducirlo
4. Incluye modelo de dispositivo

---

## 🌙 Recuerda

**Tu seguridad es tu responsabilidad.**

NightSafe es una herramienta, pero:

- No reemplaza llamar a policía
- No reemplaza el buen juicio
- No garantiza 100% seguridad
- Confía en tu instinto

**Camina seguro. Usa NightSafe. ¡Mantente vivo!**

---

**Versión**: 1.0.0  
**Fecha**: 24 de Noviembre 2024  
**Estado**: ✅ Completo y Funcional

🌙 **NightSafe - Tu Seguridad Nocturna es Nuestra Prioridad**
