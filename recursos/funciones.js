
window.addEventListener('load', iniciar);

function iniciar() {
    iniciarMenu();
    iniciarCalculadora();
    iniciarValidacionFormulario();
    iniciarMapaSedes();
}

// MENÚ RESPONSIVE
function iniciarMenu() {
    const botones = document.querySelectorAll('.boton-menu');

    botones.forEach(function (boton) {
        boton.addEventListener('click', function () {
            const nav = boton.parentElement.querySelector('nav');

            if (!nav) return;

            nav.classList.toggle('activo');
            boton.classList.toggle('activo');

            const abierto = nav.classList.contains('activo');
            boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
        });
    });
}

// ACTIVIDADES, HORARIOS Y PRECIOS
const actividadesAcademia = {
    boxeo: {
        nombre: 'Boxeo recreativo',
        sede: 'Olivos',
        dias: 'Lunes y miércoles',
        horario: '7:30',
        precio1: 60000,
        precio2: 70000,
        edadMinima: 15,
        sexo: 'todos'
    },
    kickMixtoManana: {
        nombre: 'Kickboxing mixto - Turno mañana',
        sede: 'Olivos',
        dias: 'Martes y jueves',
        horario: '11:30',
        precio1: 60000,
        precio2: 70000,
        edadMinima: 15,
        sexo: 'todos'
    },
    kickMixtoNoche: {
        nombre: 'Kickboxing mixto - Turno noche',
        sede: 'Olivos',
        dias: 'Martes y jueves',
        horario: '20:00',
        precio1: 60000,
        precio2: 70000,
        edadMinima: 15,
        sexo: 'todos'
    },
    kickFemenino: {
        nombre: 'Kickboxing femenino',
        sede: 'Olivos',
        dias: 'Martes y jueves',
        horario: '18:00',
        precio1: 50000,
        precio2: 55000,
        edadMinima: 14,
        sexo: 'mujer'
    },
    tkdKidsOlivos: {
        nombre: 'Taekwon-Do Kids',
        sede: 'Olivos',
        dias: 'Lunes y miércoles',
        horario: '17:15',
        precio1: 55000,
        precio2: 65000,
        edadMinima: 4,
        edadMaxima: 7,
        sexo: 'todos'
    },
    tkdInfantilesOlivos: {
        nombre: 'Taekwon-Do Infantiles',
        sede: 'Olivos',
        dias: 'Lunes y miércoles',
        horario: '18:00',
        precio1: 55000,
        precio2: 65000,
        edadMinima: 8,
        edadMaxima: 12,
        sexo: 'todos'
    },
    tkdJuvenilesOlivos: {
        nombre: 'Taekwon-Do Juveniles y Adultos',
        sede: 'Olivos',
        dias: 'Lunes y miércoles',
        horario: '19:00',
        precio1: 60000,
        precio2: 70000,
        edadMinima: 13,
        sexo: 'todos'
    },
    tkdCompetidores: {
        nombre: 'Taekwon-Do Competidores',
        sede: 'Olivos',
        dias: 'Lunes y miércoles',
        horario: '20:00',
        precio1: 60000,
        precio2: 70000,
        edadMinima: 15,
        sexo: 'todos',
        requiereCompetidor: true
    },
    tkdKidsMaschwitz: {
        nombre: 'Taekwon-Do Kids',
        sede: 'Ingeniero Maschwitz',
        dias: 'Martes y jueves',
        horario: '17:15',
        precio1: 55000,
        precio2: 65000,
        edadMinima: 4,
        edadMaxima: 7,
        sexo: 'todos'
    },
    tkdInfantilesMaschwitz: {
        nombre: 'Taekwon-Do Infantiles',
        sede: 'Ingeniero Maschwitz',
        dias: 'Martes y jueves',
        horario: '18:00',
        precio1: 55000,
        precio2: 65000,
        edadMinima: 8,
        edadMaxima: 12,
        sexo: 'todos'
    },
    tkdJuvenilesMaschwitz: {
        nombre: 'Taekwon-Do Juveniles y Adultos',
        sede: 'Ingeniero Maschwitz',
        dias: 'Martes y jueves',
        horario: '19:30',
        precio1: 60000,
        precio2: 70000,
        edadMinima: 13,
        sexo: 'todos'
    }
};

function formatearPesos(valor) {
    return '$' + valor.toLocaleString('es-AR');
}

// CALCULADORA Y FILTRO DE ACTIVIDADES
function iniciarCalculadora() {
    const sede = document.querySelector('#sede-cuotas');
    const sexo = document.querySelector('#sexo-cuotas');
    const edad = document.querySelector('#edad-cuotas');
    const competidor = document.querySelector('#competidor-cuotas');
    const lista = document.querySelector('#actividades-disponibles');
    const frecuencia = document.querySelector('#frecuencia');
    const resultado = document.querySelector('#resultado-cuota');
    const resumen = document.querySelector('#resumen-seleccion');
    const medioPago = document.querySelector('#medio-pago');
    const datosAlias = document.querySelector('#datos-alias');
    const aliasPago = document.querySelector('#alias-pago');
    const botonCopiarAlias = document.querySelector('#copiar-alias');
    const mensajeCopia = document.querySelector('#mensaje-copia');

    if (!sede || !sexo || !edad || !lista || !frecuencia || !resultado) {
        return;
    }

    // Guarda las actividades seleccionadas aunque se cambie de sede.
    let seleccionadas = [];

    function actividadDisponible(actividad) {
        const edadActual = Number(edad.value);

        if (!sede.value || !sexo.value || !edad.value || edadActual < 4) {
            return false;
        }

        if (actividad.sede !== sede.value) {
            return false;
        }

        if (edadActual < actividad.edadMinima) {
            return false;
        }

        if (actividad.edadMaxima && edadActual > actividad.edadMaxima) {
            return false;
        }

        if (actividad.sexo !== 'todos' && actividad.sexo !== sexo.value) {
            return false;
        }

        if (actividad.requiereCompetidor && competidor.value !== 'si') {
            return false;
        }

        return true;
    }

    function actualizarLista() {
        lista.innerHTML = '<legend>5. Actividades disponibles</legend>';

        if (!sede.value || !sexo.value || !edad.value) {
            lista.insertAdjacentHTML(
                'beforeend',
                '<p>Completá sede, sexo y edad para ver las actividades disponibles.</p>'
            );
            actualizarPrecio();
            return;
        }

        const edadActual = Number(edad.value);

        if (edadActual < 4 || edadActual > 100) {
            lista.insertAdjacentHTML(
                'beforeend',
                '<p>Ingresá una edad válida para consultar las actividades.</p>'
            );
            actualizarPrecio();
            return;
        }

        const disponibles = Object.entries(actividadesAcademia).filter(
            function ([id, actividad]) {
                return actividadDisponible(actividad);
            }
        );

        // Si cambia la edad o el sexo, se quitan las actividades que ya no corresponden.
        seleccionadas = seleccionadas.filter(function (id) {
            return actividadDisponible(actividadesAcademia[id]);
        });

        if (disponibles.length === 0) {
            lista.insertAdjacentHTML(
                'beforeend',
                '<p>No hay actividades disponibles con los datos seleccionados.</p>'
            );
            actualizarPrecio();
            return;
        }

        disponibles.forEach(function ([id, actividad]) {
            const etiqueta = document.createElement('label');
            const checkbox = document.createElement('input');

            checkbox.type = 'checkbox';
            checkbox.name = 'actividades-cuota';
            checkbox.value = id;
            checkbox.checked = seleccionadas.includes(id);

            checkbox.addEventListener('change', function () {
                if (checkbox.checked) {
                    if (!seleccionadas.includes(id)) {
                        seleccionadas.push(id);
                    }
                } else {
                    seleccionadas = seleccionadas.filter(function (elemento) {
                        return elemento !== id;
                    });
                }

                actualizarPrecio();
            });

            etiqueta.appendChild(checkbox);

            const texto = document.createTextNode(
                ' ' + actividad.nombre + ' — ' +
                actividad.dias + ' a las ' +
                actividad.horario + ' hs'
            );

            etiqueta.appendChild(texto);
            lista.appendChild(etiqueta);
        });

        actualizarPrecio();
    }

    function actualizarPrecio() {
        if (seleccionadas.length === 0) {
            resultado.textContent = 'Seleccioná al menos una actividad.';
            resumen.textContent = '';
            frecuencia.disabled = false;
            return;
        }

        const esPaseLibre = seleccionadas.length >= 2;
        let total = 0;

        if (esPaseLibre) {
            total = 80000;
            frecuencia.disabled = true;
        } else {
            frecuencia.disabled = false;

            const actividad = actividadesAcademia[seleccionadas[0]];

            total = frecuencia.value === '1'
                ? actividad.precio1
                : actividad.precio2;
        }

        resultado.textContent = formatearPesos(total) + ' por mes';

        if (esPaseLibre) {
            resultado.textContent += ' — Pase libre';
        }

        const nombres = seleccionadas.map(function (id) {
            const actividad = actividadesAcademia[id];
            return actividad.nombre + ' (' + actividad.sede + ')';
        });

        resumen.textContent = 'Actividades seleccionadas: ' + nombres.join(' / ');

        if (esPaseLibre) {
            resumen.textContent += '. El pase libre incluye dos o más actividades.';
        }
    }

    sede.addEventListener('change', actualizarLista);
    sexo.addEventListener('change', actualizarLista);
    edad.addEventListener('input', actualizarLista);
    edad.addEventListener('change', actualizarLista);
    competidor.addEventListener('change', actualizarLista);
    frecuencia.addEventListener('change', actualizarPrecio);

    actualizarLista();


// DETERMINAR EL ALIAS SEGÚN LA ACTIVIDAD
function obtenerAlias() {

    // Pase libre: dos o más actividades
    if (seleccionadas.length >= 2) {
        return 'marcelobordiez';
    }

    const actividad = seleccionadas[0];

    // Actividades a cargo de Marcelo
    if (
        ['boxeo', 'kickMixtoManana', 'kickMixtoNoche',
         'tkdJuvenilesOlivos', 'tkdCompetidores'].includes(actividad)
    ) {
        return 'marcelobordiez';
    }

    // Actividades a cargo de Bianca
    if (
        ['kickFemenino', 'tkdInfantilesOlivos'].includes(actividad)
    ) {
        return 'bianca.bordiez.mp';
    }

    // Actividades a cargo de Aldana
    if (
        ['tkdKidsOlivos', 'tkdKidsMaschwitz',
         'tkdInfantilesMaschwitz', 'tkdJuvenilesMaschwitz'].includes(actividad)
    ) {
        return 'aldubor10.mp';
    }

    return '';
}


// MOSTRAR U OCULTAR EL ALIAS
function actualizarAlias() {

    if (!datosAlias || !medioPago || !aliasPago) {
        return;
    }

    if (
        medioPago.value !== 'mercado-pago' ||
        seleccionadas.length === 0
    ) {
        datosAlias.hidden = true;
        return;
    }

    const alias = obtenerAlias();

    if (!alias) {
        datosAlias.hidden = true;
        return;
    }

    aliasPago.textContent = alias;
    datosAlias.hidden = false;

    actualizarAlias();
}


// CAMBIO DEL MEDIO DE PAGO
if (medioPago) {
    medioPago.addEventListener('change', actualizarAlias);
}


// COPIAR ALIAS
if (botonCopiarAlias) {

    botonCopiarAlias.addEventListener('click', async function () {

        const alias = obtenerAlias();

        if (!alias) {
            return;
        }

        try {

            await navigator.clipboard.writeText(alias);

            mensajeCopia.textContent = 'Alias copiado correctamente.';

        } catch (error) {

            mensajeCopia.textContent =
                'No se pudo copiar automáticamente. Seleccioná el alias y copialo.';

        }

    });

}

}

// VALIDACIÓN DEL FORMULARIO DE CONTACTO
function iniciarValidacionFormulario() {
    const formulario = document.querySelector('.form-contacto');

    if (!formulario) {
        return;
    }

    const campos = formulario.querySelectorAll(
        'input[required], select[required], textarea[required]'
    );

    function validarCampo(campo) {
        const valido = campo.checkValidity();

        campo.classList.toggle('campo-invalido', !valido);
        campo.classList.toggle(
            'campo-valido',
            valido && campo.value.trim() !== ''
        );

        campo.setAttribute('aria-invalid', valido ? 'false' : 'true');

        return valido;
    }

    campos.forEach(function (campo) {
        campo.addEventListener('input', function () {
            validarCampo(campo);
        });

        campo.addEventListener('change', function () {
            validarCampo(campo);
        });

        campo.addEventListener('blur', function () {
            validarCampo(campo);
        });
    });

    formulario.addEventListener('submit', function (evento) {
        let formularioValido = true;

        campos.forEach(function (campo) {
            if (!validarCampo(campo)) {
                formularioValido = false;
            }
        });

        if (!formularioValido) {
            evento.preventDefault();
        } else {
            evento.preventDefault();
            alert('¡Formulario validado! Para recibir solicitudes reales, falta conectarlo a un servicio o servidor.');
        }
    });

    // Recupera la actividad y la sede si llega desde otra página.
    const parametros = new URLSearchParams(window.location.search);
    const actividad = parametros.get('actividad');
    const sede = parametros.get('sede');

    const campoActividad = document.querySelector('#actividad');
    const campoSede = document.querySelector('#sede');

    const equivalencias = {
        tkdKidsOlivos: 'tkd-kids',
        tkdKidsMaschwitz: 'tkd-kids',
        tkdInfantilesOlivos: 'tkd-infantiles',
        tkdInfantilesMaschwitz: 'tkd-infantiles',
        tkdJuvenilesOlivos: 'tkd-adultos',
        tkdJuvenilesMaschwitz: 'tkd-adultos',
        tkdCompetidores: 'tkd-adultos',
        kickFemenino: 'kick-femenino',
        kickMixtoManana: 'kick-mixto',
        kickMixtoNoche: 'kick-mixto',
        boxeo: 'boxeo'
    };

    if (actividad && campoActividad && equivalencias[actividad]) {
        campoActividad.value = equivalencias[actividad];
    }

    if (sede && campoSede) {
        campoSede.value = sede.toLowerCase().includes('olivos')
            ? 'olivos'
            : 'maschwitz';
    }
}

// MAPA DE SEDES: consulta las direcciones a la API de Nominatim.
function iniciarMapaSedes() {

    const contenedorMapa = document.querySelector('#mapa-academia');
    const estado = document.querySelector('#estado-mapa');
    const botones = document.querySelectorAll('.btn-ubicacion');

    if (!contenedorMapa || !estado || botones.length === 0) return;

    if (typeof L === 'undefined') {
        estado.textContent = 'No se pudo cargar el mapa. Revisá tu conexión a internet.';
        return;
    }

    const mapa = L.map('mapa-academia');

   
    
    L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        {
            maxZoom: 19,
            attribution:
                'Powered by <a href="https://www.esri.com/">Esri</a> | ' +
                'Sources: Esri, HERE, Garmin, USGS, ' +
                '© OpenStreetMap contributors, and the GIS User Community'
        }
    ).addTo(mapa);



    mapa.setView([-34.4, -58.7], 10);

    const sedes = {
        olivos: {
            nombre: 'Sede Olivos - Club Unión de Olivos',
            direccion: 'Domingo Faustino Sarmiento 3551, Olivos, Buenos Aires, Argentina'
        },

        maschwitz: {
            nombre: 'Sede Ingeniero Maschwitz',
            direccion: 'Santa Fe 640, Ingeniero Maschwitz, Buenos Aires, Argentina'
        }
    };

    const ubicacionesGuardadas = {};
    let marcadorActual = null;
    let ultimaConsulta = 0;

    // Consulta la API y obtiene las coordenadas de la dirección.
    async function obtenerCoordenadas(sede) {

        if (ubicacionesGuardadas[sede]) {
            return ubicacionesGuardadas[sede];
        }

        // Espera para respetar el límite de consultas de Nominatim.
        const espera = Math.max(0, 1100 - (Date.now() - ultimaConsulta));

        if (espera > 0) {
            await new Promise(function (resolver) {
                window.setTimeout(resolver, espera);
            });
        }

        const parametros = new URLSearchParams({
            q: sedes[sede].direccion,
            format: 'jsonv2',
            limit: '1',
            countrycodes: 'ar'
        });

        ultimaConsulta = Date.now();

        const respuesta = await fetch(
            'https://nominatim.openstreetmap.org/search?' + parametros.toString(),
            {
                method: 'GET',
                headers: {
                    'Accept': 'application/json'
                }
            }
        );

        if (!respuesta.ok) {
            throw new Error('La búsqueda de la dirección no está disponible.');
        }

        const datos = await respuesta.json();

        if (!datos.length) {
            throw new Error('No se encontró la dirección. Podés usar el enlace Cómo llegar.');
        }

        const coordenadas = {
            latitud: Number(datos[0].lat),
            longitud: Number(datos[0].lon),
            nombreEncontrado: datos[0].display_name
        };

        ubicacionesGuardadas[sede] = coordenadas;

        return coordenadas;
    }

    // Escucha los clics de los botones de cada sede.
    botones.forEach(function (boton) {

        boton.addEventListener('click', async function () {

            const sede = boton.dataset.sede;

            if (!sedes[sede]) return;

            botones.forEach(function (otroBoton) {
                otroBoton.disabled = true;
            });

            estado.textContent = 'Buscando la ubicación de ' + sedes[sede].nombre + '...';

            try {

                const ubicacion = await obtenerCoordenadas(sede);

                const punto = [
                    ubicacion.latitud,
                    ubicacion.longitud
                ];

                mapa.setView(punto, 16);

                if (marcadorActual) {
                    mapa.removeLayer(marcadorActual);
                }

                marcadorActual = L.marker(punto).addTo(mapa);

                marcadorActual.bindPopup(
                    '<strong>' + sedes[sede].nombre + '</strong><br>' +
                    sedes[sede].direccion
                ).openPopup();

                estado.textContent = 'Ubicación encontrada: ' + sedes[sede].direccion;

                window.setTimeout(function () {
                    mapa.invalidateSize();
                }, 100);

            } catch (error) {

                estado.textContent = error.message ||
                    'Ocurrió un error al consultar la ubicación.';

            } finally {

                botones.forEach(function (otroBoton) {
                    otroBoton.disabled = false;
                });

            }

        });

    });

}

