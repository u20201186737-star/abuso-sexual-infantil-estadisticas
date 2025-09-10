let chartIncidenciasFecha;  // Gráfico incidencias por fecha

function cargarOpciones(datos) {
    const municipios = [...new Set(datos.map(item => item.MUNICIPIO))];
    const delitos = [...new Set(datos.map(item => item.DELITO))];

    const selectMunicipio = document.getElementById("selectMunicipio");
    const selectDelito = document.getElementById("selectDelito");

    // Limpiar opciones previas
    selectMunicipio.innerHTML = '<option value="">-- Seleccione un municipio --</option>';
    selectDelito.innerHTML = '<option value="">-- Seleccione un delito --</option>';

    municipios.forEach(mun => {
        const option = document.createElement("option");
        option.value = mun;
        option.text = mun;
        selectMunicipio.add(option);
    });

    delitos.forEach(d => {
        const option = document.createElement("option");
        option.value = d;
        option.text = d;
        selectDelito.add(option);
    });
}

async function obtenerDatosSeleccionados(municipio, delito) {
    const datos = window.delitosSexualesData;
    const filtrados = datos.filter(item => item.MUNICIPIO === municipio && item.DELITO === delito);

    if (filtrados.length === 0) {
        alert(`No se encontraron registros para "${municipio}" con "${delito}"`);
        return null;
    }

    const conteos = {};
    filtrados.forEach(item => {
        const fecha = item.FECHA.substring(0, 10);
        conteos[fecha] = (conteos[fecha] || 0) + 1;
    });

    return {
        categorias: Object.keys(conteos),
        valores: Object.values(conteos)
    };
}

async function actualizarGraficoIncidencias() {
    const municipio = document.getElementById("selectMunicipio").value;
    const delito = document.getElementById("selectDelito").value;

    if (!municipio || !delito) {
        alert("Por favor, selecciona un municipio y un delito.");
        return;
    }

    const datos = await obtenerDatosSeleccionados(municipio, delito);
    if (!datos) return;

    if (chartIncidenciasFecha) {
        chartIncidenciasFecha.destroy();
    }

    const ctx = document.getElementById("graficoBarras").getContext("2d");
    chartIncidenciasFecha = new Chart(ctx, {
        type: "bar",
        data: {
            labels: datos.categorias,
            datasets: [{
                label: `Incidencias en ${municipio} por "${delito}"`,
                data: datos.valores,
                backgroundColor: "rgba(227, 27, 35, 0.7)"
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

window.onload = () => {
    if (window.delitosSexualesData) {
        cargarOpciones(window.delitosSexualesData);
    }

    // Event listeners para actualización dinámica
    document.getElementById("selectMunicipio").addEventListener("change", actualizarGraficoIncidencias);
    document.getElementById("selectDelito").addEventListener("change", actualizarGraficoIncidencias);

    document.getElementById("formFiltros").addEventListener("submit", async (e) => {
        e.preventDefault();

        const municipio = document.getElementById("selectMunicipio").value;
        const delito = document.getElementById("selectDelito").value;

        if (!municipio || !delito) {
            alert("Por favor, selecciona municipio y delito para generar gráficos.");
            return;
        }

        // Aquí debe construirse el objeto datos reales con todas las categorías posibles
        // Esta es una estructura ejemplo para que la implemente según sus datos reales
        // Se deben llenar con valores reales o 0 cuando no haya casos para esa categoría

        const categoriasCircunstancia = ['FLAGRANCIA LEY 906', 'ORDEN JUDICIAL LEY 906', 'ORDEN JUDICIAL LEY 600'];
        const categoriasGenero = ['MASCULINO', 'FEMENINO'];
        const categoriasZona = ['URBANA', 'RURAL'];

        // Función auxiliar para normalizar datos y asegurar que todas las categorías estén presentes
        function normalizarDatos(categorias, datos) {
            return categorias.map(cat => datos[cat] || 0);
        }

        // Ejemplo: aquí debe obtener o calcular los datos reales para el municipio y delito
        // Por ahora se usan datos demo ajustados para mostrar estructura completa
        // Reemplace con su lógica para extraer datos de window.delitosSexualesData según filtros
        const flagranciaData = { 'FLAGRANCIA LEY 906': 0, 'ORDEN JUDICIAL LEY 906': 0, 'ORDEN JUDICIAL LEY 600': 0 };
        const generoData = { 'MASCULINO': 0, 'FEMENINO': 0 };
        const zonaData = { 'URBANA': 0, 'RURAL': 0 };

        // Ejemplo: recorrido datos filtrados para sumar categorías reales (esto debe adaptarse a sus datos)
        window.delitosSexualesData.forEach(item => {
            if (item.MUNICIPIO === municipio && item.DELITO === delito) {
                const circ = item['CIRCUNSTACIA DE LA CAPTURA'].toUpperCase();
                const gen = item['GENERO'].toUpperCase();
                const zona = item['ZONA'].toUpperCase();

                // Sumar flagrancia
                if (flagranciaData.hasOwnProperty(circ)) flagranciaData[circ]++;
                // Sumar género
                if (generoData.hasOwnProperty(gen)) generoData[gen]++;
                // Sumar zona
                if (zonaData.hasOwnProperty(zona)) zonaData[zona]++;
            }
        });

        const datosGraficos = {
            flagrancia: flagranciaData,
            genero: generoData,
            zona: zonaData
        };

        generarGraficos(datosGraficos);
    });
};

let chartCircunstancia, chartGenero, chartZona;

function generarGraficos(datos) {
    if (chartCircunstancia) chartCircunstancia.destroy();
    if (chartGenero) chartGenero.destroy();
    if (chartZona) chartZona.destroy();

    // Categorías completas para cada gráfico (asegura consistencia)
    const categoriasCircunstancia = ['FLAGRANCIA LEY 906', 'ORDEN JUDICIAL LEY 906', 'ORDEN JUDICIAL LEY 600'];
    const categoriasGenero = ['MASCULINO', 'FEMENINO'];
    const categoriasZona = ['URBANA', 'RURAL'];

    // Función para normalizar datos y llenar con 0 donde no haya
    function normalizarDatos(categorias, datos) {
        return categorias.map(cat => datos[cat] || 0);
    }

    const dataCirc = normalizarDatos(categoriasCircunstancia, datos.flagrancia);
    const dataGen = normalizarDatos(categoriasGenero, datos.genero);
    const dataZona = normalizarDatos(categoriasZona, datos.zona);

    const ctxCirc = document.getElementById('graficoCircunstancia').getContext('2d');
    chartCircunstancia = new Chart(ctxCirc, {
        type: 'pie',
        data: {
            labels: categoriasCircunstancia,
            datasets: [{
                data: dataCirc,
                backgroundColor: ['#E31B23', '#FFD1CF', '#FFB0B0'],
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { position: 'bottom' } }
        }
    });

    const ctxGen = document.getElementById('graficoGenero').getContext('2d');
    chartGenero = new Chart(ctxGen, {
        type: 'bar',
        data: {
            labels: categoriasGenero,
            datasets: [{
                label: 'Casos',
                data: dataGen,
                backgroundColor: ['#E31B23', '#F57C7C']
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true, stepSize: 1 } },
            plugins: { legend: { display: false } }
        }
    });

    const ctxZona = document.getElementById('graficoZona').getContext('2d');
    chartZona = new Chart(ctxZona, {
        type: 'doughnut',
        data: {
            labels: categoriasZona,
            datasets: [{
                data: dataZona,
                backgroundColor: ['#E31B23', '#FABABA']
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { position: 'right' } }
        }
    });
}

