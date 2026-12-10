# Academia Bordiez - Old School

## Descripción del proyecto

Academia Bordiez - Old School es un sitio web multipágina desarrollado para presentar las actividades, horarios, aranceles y sedes de la academia.

El proyecto busca facilitar el acceso a la información de la academia y ofrecer herramientas interactivas para consultar actividades, calcular cuotas y encontrar las ubicaciones de entrenamiento.

Fue desarrollado como proyecto integrador de la asignatura Programación Web I de la Tecnicatura Universitaria en Programación de Sistemas de UCES.

## Tecnologías utilizadas

- **HTML5:** estructura y contenido de las páginas.
- **CSS3:** diseño visual y adaptación responsive.
- **JavaScript:** interactividad y lógica de las funcionalidades.
- **Fetch API:** realización de solicitudes HTTP a una API pública.
- **Async/await:** manejo de operaciones asíncronas.
- **JSON:** formato de los datos recibidos desde la API.
- **Nominatim:** servicio de geocodificación para buscar direcciones y obtener coordenadas.
- **Leaflet:** biblioteca JavaScript para crear el mapa interactivo.
- **Esri ArcGIS:** servicio cartográfico utilizado para visualizar las calles.
- **Git y GitHub:** control de versiones y alojamiento del código fuente.

## Estructura del proyecto

```text
ProgAB10/
│
├── index.html
├── servicios.html
├── cuotas.html
├── sedes.html
├── contacto.html
│
├── css/
│   └── styles.css
│
├── recursos/
│   └── funciones.js
│
├── img/
│   ├── logo-academia.png
│   ├── Bordiez - Logo AB10.png
│   ├── boxeo-recreativo.jpg
│   ├── kickboxing-femenino.jpg
│   ├── kickboxing-mixto.jpg
│   ├── taekwondo-adultos.jpg
│   ├── taekwondo-competidores.jpg
│   ├── taekwondo-infantil.jpg
│   └── taekwondo-kids.jpg
│
└── README.md
```

## Descripción de las páginas

### Inicio (`index.html`)
Presenta la academia y permite acceder a las diferentes secciones del sitio.

### Disciplinas (`servicios.html`)
Muestra las disciplinas deportivas ofrecidas por la academia, con sus respectivas descripciones e imágenes.

### Cuotas y horarios (`cuotas.html`)
Incluye un selector interactivo para consultar las actividades disponibles y calcular el valor de la cuota mensual.

Permite filtrar las actividades según:
- Sede.
- Sexo.
- Edad.
- Condición de competidor/a.

También permite seleccionar la frecuencia semanal y contempla el pase libre mensual al seleccionar dos o más actividades.

### Nuestras sedes (`sedes.html`)
Presenta las ubicaciones de la academia:

- **Olivos:** Club Unión de Olivos, Domingo Faustino Sarmiento 3551, Olivos, Buenos Aires.
- **Ingeniero Maschwitz:** Santa Fe 640, Ingeniero Maschwitz, Buenos Aires.

Incluye un mapa interactivo para consultar la ubicación de cada sede.

### Contacto y clase gratis (`contacto.html`)
Contiene un formulario con campos para ingresar datos personales, seleccionar una sede y una actividad, y escribir consultas.

El formulario incorpora validaciones mediante JavaScript. Actualmente realiza una validación del lado del cliente y muestra un mensaje de confirmación, pero no envía los datos a un servidor.

## Funcionalidades JavaScript

Las funcionalidades se encuentran centralizadas en `recursos/funciones.js`.

- **Inicialización:** utiliza el evento `load` para ejecutar las funciones cuando termina de cargar la página.
- **Menú responsive:** permite abrir y cerrar el menú de navegación mediante eventos.
- **Calculadora de cuotas:** utiliza un objeto con los datos de las actividades y aplica filtros y cálculos según las selecciones del usuario.
- **Validación del formulario:** comprueba los campos obligatorios y actualiza su estado visual mientras el usuario escribe.
- **Mapa interactivo:** consulta una API pública para obtener coordenadas y utiliza Leaflet para representar las ubicaciones.

## Integración de API pública

Para la integración de datos externos se utiliza **Nominatim**, el servicio de geocodificación de OpenStreetMap.

La API permite realizar búsquedas de direcciones y obtener sus coordenadas geográficas.

El proceso funciona de la siguiente manera:

1. El usuario selecciona una sede mediante el botón «Ver en el mapa».
2. JavaScript construye los parámetros de búsqueda con la dirección seleccionada.
3. Se realiza una solicitud HTTP utilizando `fetch()`.
4. Se utiliza `async/await` para esperar la respuesta.
5. La respuesta se convierte a formato JSON mediante `response.json()`.
6. Se extraen los valores de latitud y longitud.
7. Los datos obtenidos se utilizan dinámicamente para centrar el mapa y colocar un marcador mediante Leaflet.

El endpoint utilizado es:

https://nominatim.openstreetmap.org/search

Ejemplo simplificado del consumo de la API:

```javascript
const respuesta = await fetch(url);

const datos = await respuesta.json();

const coordenadas = {
    latitud: Number(datos[0].lat),
    longitud: Number(datos[0].lon)
};
```

Para evitar consultas repetidas, se implementa una caché en memoria que conserva las coordenadas ya obtenidas durante la sesión. También se incorpora una espera entre consultas para respetar el límite de uso del servicio.

Leaflet se utiliza para controlar el mapa interactivo, mientras que Esri ArcGIS proporciona la cartografía de calles visualizada.

## Instalación y ejecución local

Para ejecutar el proyecto localmente:

1. Descargar o clonar el repositorio.
2. Colocar la carpeta del proyecto dentro del directorio de publicación de Apache en MAMP.
3. Iniciar el servidor Apache.
4. Abrir el navegador.
5. Ingresar a:

```text
http://localhost/ProgAB10/
```

Es necesario contar con conexión a Internet para utilizar Nominatim y cargar los recursos externos del mapa.

## Organización del código

El proyecto mantiene una separación de responsabilidades:

- Los documentos HTML contienen la estructura semántica.
- `css/styles.css` contiene los estilos y las reglas responsive.
- `recursos/funciones.js` contiene la lógica y las funcionalidades interactivas.

## Autoría

Proyecto desarrollado para la asignatura **Programación Web I**.

**Institución:** Universidad de Ciencias Empresariales y Sociales (UCES).

**Carrera:** Tecnicatura Universitaria en Programación de Sistemas.

**Año:** 2026.

## Enlaces

- **Repositorio GitHub:** [Agregar URL pública del repositorio]
- **Sitio web publicado:** [Agregar URL del sitio desplegado]
