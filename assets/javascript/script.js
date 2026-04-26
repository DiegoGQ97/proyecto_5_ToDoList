




const tareas = [
    { id: 16, nombre: "Hacer aseo en el depa", completada: false },
    { id: 60, nombre: "Estudiar JS", completada: false },
    { id: 24, nombre: "Sacar a pasear al perro", completada: false }
];


const tabla = document.querySelector("#listaTareas");
const input = document.querySelector("#nuevaTarea");
const btn = document.querySelector("#btnAgregar");
const totalCaja = document.querySelector("#totalTareas");
const realizadasCaja = document.querySelector("#realizadasTareas");


/* dibujar tabla */

function pintarTabla() {
    let contenido = "";

    for (let t of tareas) {
        contenido += `
            <tr>
                <td>${t.id}</td>
                <td class="${t.completada ? 'completada' : ''}">${t.nombre}</td>
                <td>
                    <input type="checkbox" ${t.completada ? 'checked' : ''} 
                    onclick="check(${t.id})">
                </td>
                <td>
                    <button onclick="borrar(${t.id})">❌</button>
                </td>
            </tr>`;
    }
    
    tabla.innerHTML = contenido;
    actualizarTotales();
}

/* agregar tarea */
btn.onclick = function() {
    const texto = input.value;
    
    if (texto === "") {
        alert("¡No puedes agregar una tarea vacía!");
        return;
    }

    const nueva = {
        id: Date.now(),
        nombre: texto,
        completada: false
    };

    tareas.push(nueva);
    input.value = "";
    console.log("Nueva tarea agregada:", nueva); // Un log para que parezca real
    pintarTabla();
};

/* borrar */
function borrar(id) {
    const index = tareas.findIndex((item) => item.id === id);
    tareas.splice(index, 1);
    pintarTabla();
}

/* checks */
function check(id) {
    const index = tareas.findIndex((item) => item.id === id);
    tareas[index].completada = !tareas[index].completada;
    pintarTabla();
}

/* calculadora de tareaws */
function actualizarTotales() {
    totalCaja.innerHTML = tareas.length;
    const cuenta = tareas.filter(t => t.completada).length;
    realizadasCaja.innerHTML = cuenta;
}


pintarTabla();

