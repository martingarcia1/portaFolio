# Portafolio 2027: diseño

Fecha: 22/12/2026. Estado: aprobado por Martín, con dos cambios: "Sobre mí" sin foto y dos proyectos de clientes nuevos.

## Para qué

Que el portafolio ayude a Martín a conseguir en 2027 un trabajo en relación de dependencia y también clientes freelance. Lo pidió con mejor redacción y mejor diseño, conservando el estilo actual: "como lo tengo ahora pero mejorado".

Funciona si:

- quien recluta entiende en segundos qué hace, ve su experiencia y descarga el CV;
- el dueño de un negocio encuentra qué puede pedirle y cómo escribirle.

## Qué no es

- No es un rediseño desde cero: ya se descartaron tres propuestas con otra estética.
- No incluye blog, panel de administración, modo claro ni páginas por proyecto.
- No publica nada inventado: sin cifras, resultados ni testimonios que no estén respaldados.

## Caminos considerados

| Camino | A favor | En contra |
|---|---|---|
| A. Una página, con el empleo primero | Simple, todo a la vista | El cliente baja más |
| B. Dos caminos desde la portada | Cada público va a lo suyo | Un clic más, contenido dividido |
| C. Dos páginas separadas | Un enlace por público | El doble de textos para mantener |

**Elegido por Martín: A + B.** Una sola página, con dos botones en la portada que bajan a la sección de cada público.

## La página

Menú fijo: Proyectos, Experiencia, Servicios, Sobre mí, Contacto y selector ES / EN. En el celular se despliega.

1. **Portada.** Saludo, "Desarrollador de software", una frase y la foto. "Busco un desarrollador" baja a Experiencia; "Necesito un sistema", a Servicios. Debajo: CV, GitHub y LinkedIn.
2. **Proyectos.** Joyerías Marcelo Chavan y CHOCOLATUC a todo el ancho; La Barbería y Mera's en tarjetas medianas; Avanzar Group, MG Store y CotizaYa en tarjetas chicas. Cada uno con captura, descripción, tecnologías, sitio y, si es público, código.
3. **Experiencia.** Línea de tiempo: freelance, profesor particular y Avanzar Group.
4. **Servicios.** Stock y ventas; turnos y clientes; tiendas y sitios web. El botón lleva a Contacto.
5. **Sobre mí.** Dos párrafos, sin foto.
6. **Herramientas y formación.** Tecnologías con ícono en cuatro grupos; UTN, React JS, JavaScript y C#, con enlace a los certificados de CoderHouse.
7. **Contacto.** Email, teléfono, ubicación y el formulario actual (EmailJS).

## Textos en español

- **Portada:** "Hago sistemas web para negocios: stock, turnos, presupuestos y ventas. Trabajo con React, Node.js y .NET."
- **Proyectos:** "Sistemas y sitios que podés abrir y probar."
  - Joyerías Marcelo Chavan: "Sitio y tienda online de una joyería tucumana fundada en 1957. Cada uno de sus tres locales tiene su propia vidriera de productos."
  - CHOCOLATUC: "Catálogo online de una casa de insumos de pastelería, con casi 500 productos. El cliente arma su pedido y lo confirma por WhatsApp."
  - La Barbería: "Los clientes reservan turnos, compran en la tienda y canjean los puntos que suman."
  - Mera's: "Tienda de indumentaria donde cada cliente puede diseñar su prenda con un personalizador en 2D."
  - Avanzar Group: "Sitio institucional de la empresa."
  - MG Store: "Tienda online hecha sin frameworks."
  - CotizaYa: "Simulador que convierte montos según la cotización del dólar."
- **Experiencia:**
  - Desarrollador freelance, ago 2023 – actualidad: "Sitios y sistemas a medida para una joyería, una casa de insumos de pastelería, una empresa de logística, una barbería y una carnicería, esta última con control de stock, presupuestos, ganancias y saldos."
  - Profesor particular, mar 2025 – actualidad: "Doy clases de matemática y programación adaptadas a cada estudiante, incluidos alumnos con TEA."
  - Desarrollador web, Avanzar Group, jun 2025 – oct 2025: "Desarrollé módulos web para la gestión interna, con interfaces en React y herramientas estadísticas para apoyar la toma de decisiones."
- **Servicios:** "¿Tu negocio necesita un sistema?" / "Contame cómo trabajás hoy y vemos qué conviene resolver primero."
  - Stock y ventas: "Productos, presupuestos, ganancias y saldos en un solo lugar."
  - Turnos y clientes: "Reservas online y puntos para quienes vuelven."
  - Tiendas y sitios web: "Una vidriera para mostrar tus productos y vender."
- **Sobre mí:** "Estudié la Tecnicatura Universitaria en Programación en la UTN de Tucumán. Desde 2023 desarrollo sistemas para empresas y pequeños negocios." / "También enseño programación. Explicar un tema a personas muy distintas me enseñó a escuchar primero y a hablar claro, y trabajo igual con clientes y equipos."
- **Contacto:** "Hablemos" / "Por un puesto en tu equipo o un sistema para tu negocio, escribime."

La versión en inglés traduce todo: proyectos, formulario, mensajes de estado y textos alternativos incluidos. Se redacta con naturalidad, no palabra por palabra.

## Diseño visual

- **Se conserva:** fondo azul oscuro (`#111927`), brillo azul, degradado azul-violeta, foto redonda, botones redondeados y tarjetas.
- **Cambia:** el brillo rodea la foto; el título crece; la letra pasa a Figtree, servida desde el propio sitio; las secciones alternan dos tonos de azul; Servicios lleva el degradado a todo el ancho.
- **Movimiento:** entrada breve en la portada y respuesta al pasar el mouse. Se desactiva si el visitante pide menos movimiento.
- **Celular:** una columna, sin desplazamiento horizontal, revisado desde 360 px.

## Requisitos

- Se mantienen React, Vite, Tailwind, i18next y EmailJS. No se agregan servicios.
- Los contenidos viven en los archivos de idioma y en datos separados de los componentes.
- Los botones que llevan a una sección son enlaces reales; todo se puede usar con teclado y los campos tienen etiqueta.
- El idioma declarado de la página cambia con el selector.
- Las imágenes se convierten a WebP en el tamaño en que se muestran. Hoy varias pesan entre 240 y 420 KB.
- Título, descripción e imagen para compartir en LinkedIn y WhatsApp.
- El formulario informa envío, éxito y error en el idioma elegido.
- Compila y pasa el lint, que hoy marca 10 errores.

## Hallazgos que se corrigen

- **Notas a la vista:** la imagen presentada como certificado de la UTN muestra el estado académico completo. Sale del sitio. Seguirá en el historial de GitHub salvo que Martín pida limpiarlo.
- **Tienda de cursos:** el 22/12/2026 quedaba en "Cargando productos" sin traer datos de Firebase. No se muestra hasta que funcione.
- **Números sin respaldo:** se quitan "4+ certificaciones", "1980+ horas" y "3+ cursos".
- **`.env` en el repositorio:** contiene claves de EmailJS que ya son visibles en el navegador por diseño, así que no es una filtración grave. Se deja de versionar, después de confirmar que el sitio publicado tiene esas variables configuradas.

## Decisiones mías, para revisar

- CotizaYa ocupa el lugar de la tienda de cursos.
- Los trabajos actuales van antes que Avanzar Group.
- Salen las habilidades blandas, Pandas, NumPy, Matplotlib, Streamlit, SOLID, Clean Code y Clean Arch, para enfocar el perfil en desarrollo web.
- Sale Instagram del pie de página.
- El CV no se modifica; se descarga el actual.

## A cargo de quien construye

División en componentes, forma de los datos, valores exactos de espaciado y herramienta para optimizar imágenes. La referencia visual es [el boceto](2026-12-22-portfolio-2027-boceto.png), anterior a los dos cambios finales.
