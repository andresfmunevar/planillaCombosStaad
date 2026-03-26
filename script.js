let datosCasos = []; // Guardará { id: x, nombre: 'y' }

function configurarNombres() {
    const n = document.getElementById('numCasos').value;
    const container = document.getElementById('nombresContainer');
    const inputsDiv = document.getElementById('inputsNombres');
    
    inputsDiv.innerHTML = '';
    if (n > 0) {
        for (let i = 0; i < n; i++) {
            inputsDiv.innerHTML += `
                <div class="caso-row">
                    <label>ID:</label>
                    <input type="number" class="id-staad-input" value="${i+1}">
                    <label>Nombre:</label>
                    <input type="text" class="nombre-caso" placeholder="Ej: D o L">
                </div>`;
        }
        container.style.display = 'block';
    }
}

function generarTabla() {
    const rows = document.querySelectorAll('.caso-row');
    datosCasos = Array.from(rows).map(row => ({
        id: row.querySelector('.id-staad-input').value || "0",
        nombre: row.querySelector('.nombre-caso').value || "Caso"
    }));
    
    const thead = document.getElementById('theadCasos');
    const tbody = document.getElementById('tbodyCasos');
    tbody.innerHTML = '';
    
    let headerHtml = '<tr><th># Comb.</th>';
    datosCasos.forEach(caso => {
        headerHtml += `<th>${caso.nombre}<br><small>(ID:${caso.id})</small></th>`;
    });
    headerHtml += '<th>Acciones</th></tr>';
    thead.innerHTML = headerHtml;
    
    document.getElementById('tablaContainer').style.display = 'block';
    agregarFila(); 
}

function crearFilaHtml(idCombo) {
    let row = document.createElement('tr');
    
    // Celda combo (ID Combinación)
    let tdCombo = document.createElement('td');
    tdCombo.innerHTML = `<input type="number" class="input-cell input-combo" value="${idCombo}">`;
    row.appendChild(tdCombo);
    
    // Celdas de factores (asociadas a los casos básicos)
    datosCasos.forEach(caso => {
        let td = document.createElement('td');
        td.innerHTML = `<input type="text" class="input-cell val-caso" data-id-caso="${caso.id}" placeholder="-">`;
        row.appendChild(td);
    });
    
    let tdAcciones = document.createElement('td');
    tdAcciones.className = 'actions-cell';
    tdAcciones.innerHTML = `
        <button class="btn-insert" onclick="insertarAqui(this)">+ Insertar</button>
        <button class="btn-delete" onclick="eliminarFila(this)">X</button>
    `;
    row.appendChild(tdAcciones);
    
    return row;
}

function agregarFila() {
    const tbody = document.getElementById('tbodyCasos');
    const inicio = parseInt(document.getElementById('inicioCombo').value);
    const index = tbody.rows.length > 0 ? 
        parseInt(tbody.lastElementChild.querySelector('.input-combo').value) + 1 : 
        inicio;
    tbody.appendChild(crearFilaHtml(index));
}

function insertarAqui(boton) {
    const filaActual = boton.closest('tr');
    const valorActual = parseInt(filaActual.querySelector('.input-combo').value);
    
    const nuevaFila = crearFilaHtml(valorActual);
    filaActual.parentNode.insertBefore(nuevaFila, filaActual);
    
    let filaSiguiente = nuevaFila.nextElementSibling;
    let contador = valorActual + 1;
    while(filaSiguiente) {
        filaSiguiente.querySelector('.input-combo').value = contador;
        contador++;
        filaSiguiente = filaSiguiente.nextElementSibling;
    }
}

function eliminarFila(boton) {
    if(confirm('¿Eliminar esta combinación?')) {
        boton.closest('tr').remove();
    }
}

function exportarSTAAD() {
    const filas = document.querySelectorAll('#tbodyCasos tr');
    let output = "";

    filas.forEach(fila => {
        const idComb = fila.querySelector('.input-combo').value;
        const inputsValores = fila.querySelectorAll('.val-caso');
        
        let descriptores = []; // Para la línea de título (ej: 1.2 D)
        let comandoCargas = []; // Para la línea técnica (ej: 1 1.2)

        inputsValores.forEach((input, index) => {
            const factor = input.value.trim();
            const idCaso = input.getAttribute('data-id-caso');
            const nombreCaso = datosCasos[index].nombre; // Obtenemos el nombre asociado
            
            if (factor !== "" && !isNaN(factor)) {
                comandoCargas.push(`${idCaso} ${factor}`);
                
                descriptores.push(`${factor} ${nombreCaso}`);
            }
        });

        if (comandoCargas.length > 0) {
            const tituloCombinacion = descriptores.join(' + ');
            
            output += `LOAD COMB ${idComb} ${tituloCombinacion}\n`;
            output += `${comandoCargas.join(' ')}\n`;
        }
    });

    document.getElementById('txtOutput').value = output;
}