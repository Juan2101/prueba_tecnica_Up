document.addEventListener('DOMContentLoaded', () => {


    const selectNac = document.getElementById('nacionalidad');
    selectNac.innerHTML = '<option value="">Seleccione su pais</option>';
    const paises = ["Argentina", "Bolivia", "Brasil", "Chile", "Colombia", "Costa Rica", "Cuba", "Ecuador", "El Salvador", "España", "Guatemala", "Honduras", "México", "Nicaragua", "Panamá", "Paraguay", "Perú", "Puerto Rico", "República Dominicana", "Uruguay", "Venezuela", "Otro"];

    paises.forEach(p => {
        selectNac.innerHTML += `<option value="${p}">${p}</option>`;
    });

    fetch('/cgi-bin/public.cgi?action=carreras')
        .then(res => {
            if (!res.ok) throw new Error(`HTTP error status: ${res.status}`);
            return res.json();
        })
        .then(data => {
            console.log(data);
            if (data.error) {
                console.error("Error en DB:", data.error);
                return;
            }

            const selectCarrera = document.getElementById('carrera_id');
            data.forEach(c => {
                selectCarrera.innerHTML += `<option value="${c.id}">${c.nombre}</option>`;
            });
        })
        .catch(err => {
            console.error("Error al cargar carreras:", err);
        });


    document.getElementById('enrollForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const data = {
            nombre: document.getElementById('nombre').value.trim(),
            email: document.getElementById('email').value.trim(),
            telefono: document.getElementById('telefono').value.trim(),
            nacionalidad: document.getElementById('nacionalidad').value,
            carrera_id: document.getElementById('carrera_id').value
        };

        if (!data.nacionalidad || !data.carrera_id) {
            alert("Por favor, selecciona una nacionalidad y una carrera.");
            return;
        }

        fetch('/cgi-bin/public.cgi', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: { 'Content-Type': 'application/json' }
        })
            .then(res => res.json())
            .then(res => {
                const msgBox = document.getElementById('messageBox');
                msgBox.style.display = 'block';
                if (res.success) {
                    msgBox.className = 'alert alert-success';
                    msgBox.innerText = 'Inscripcion exitosa!';
                    this.reset();
                } else {
                    msgBox.className = 'alert alert-error';
                    msgBox.innerText = res.error;
                }
            });
    });
});