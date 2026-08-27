let listaAlumnos = []; 

const paises = ["Argentina", "Bolivia", "Brasil", "Chile", "Colombia", "Costa Rica", "Cuba", "Ecuador", "El Salvador", "España", "Guatemala", "Honduras", "México", "Nicaragua", "Panamá", "Paraguay", "Perú", "Puerto Rico", "República Dominicana", "Uruguay", "Venezuela", "Otro"];

function loadPaises() {
    const select = document.getElementById('edit_nacionalidad');
    select.innerHTML = '<option value="">Seleccione un pais</option>';
    paises.forEach(p => {
        select.innerHTML += `<option value="${p}">${p}</option>`;
    });
}

function loadCarreras() {
    fetch('/cgi-bin/public.cgi?action=carreras')
        .then(res => res.json())
        .then(data => {
            const select = document.getElementById('edit_carrera');
            select.innerHTML = '<option value="">Seleccione una carrera</option>';
            data.forEach(c => {
                select.innerHTML += `<option value="${c.id}">${c.nombre}</option>`;
            });
        });
}

function loadAlumnos() {
    fetch('/cgi-bin/admin.cgi')
        .then(res => res.json())
        .then(data => {
            listaAlumnos = data; 
            const tbody = document.querySelector('#alumnosTable tbody');
            tbody.innerHTML = '';
            
            data.forEach(a => {
                tbody.innerHTML += `
                    <tr>
                        <td>${a.nombre}</td>
                        <td>${a.email}</td>
                        <td>${a.carrera_nombre || 'N/A'}</td>
                        <td class="action-btns">
                            <button class="btn-edit" onclick="abrirEdicion(${a.id})">Editar</button>
                            <button class="btn-delete" onclick="deleteAlumno(${a.id})">Borrar</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function deleteAlumno(id) {
    if(confirm('¿Seguro que deseas eliminar este alumno?')) {
        fetch(`/cgi-bin/admin.cgi?id=${id}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(() => loadAlumnos());
    }
}

function abrirEdicion(id) {
    const alumno = listaAlumnos.find(a => a.id === id);
    if (!alumno) return;

    document.getElementById('edit_id').value = alumno.id;
    document.getElementById('edit_nombre').value = alumno.nombre;
    document.getElementById('edit_email').value = alumno.email;
    document.getElementById('edit_telefono').value = alumno.telefono;
    document.getElementById('edit_nacionalidad').value = alumno.nacionalidad;
    document.getElementById('edit_carrera').value = alumno.carrera_id;

    document.getElementById('editPanel').style.display = 'block';
    document.getElementById('editPanel').scrollIntoView({ behavior: 'smooth' });
}

function cerrarEdicion() {
    document.getElementById('editPanel').style.display = 'none';
    document.getElementById('editForm').reset();
}

document.getElementById('editForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const data = {
        id: document.getElementById('edit_id').value, 
        nombre: document.getElementById('edit_nombre').value,
        email: document.getElementById('edit_email').value,
        telefono: document.getElementById('edit_telefono').value,
        nacionalidad: document.getElementById('edit_nacionalidad').value,
        carrera_id: document.getElementById('edit_carrera').value
    };

    fetch('/cgi-bin/admin.cgi', {
        method: 'PUT',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' }
    })
    .then(res => res.json())
    .then(res => {
        if (res.success) {
            alert('Alumno modificado con exito');
            cerrarEdicion();
            loadAlumnos(); 
        } else {
            alert('Error al modificar: ' + res.error);
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    loadPaises();
    loadCarreras();
    loadAlumnos();
});