document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("formRegistro");
    const resultado = document.getElementById("resultado");

    formulario.addEventListener("submit", function (event) {

        // Evita que la página se recargue
        event.preventDefault();

        // Obtener información del formulario
        const nombre = document.getElementById("nombre").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const destino = document.getElementById("destino").value;

        const promociones =
            document.querySelector('input[name="promociones"]:checked');

        const guardar =
            document.querySelector('input[name="guardar"]:checked');

        // Mostrar área de resultado
        resultado.style.display = "block";

        // Validar nombre
        if (nombre === "") {
            resultado.innerHTML =
                '<p class="error"><strong>Error:</strong> Debe ingresar un nombre.</p>';
            return;
        }

        // Validar teléfono
        if (telefono === "") {
            resultado.innerHTML =
                '<p class="error"><strong>Error:</strong> Debe ingresar un teléfono.</p>';
            return;
        }

        // Validar correo
        if (correo === "") {
            resultado.innerHTML =
                '<p class="error"><strong>Error:</strong> Debe ingresar un correo electrónico.</p>';
            return;
        }

        // Validar destino
        if (destino === "") {
            resultado.innerHTML =
                '<p class="error"><strong>Error:</strong> Seleccione un destino.</p>';
            return;
        }

        // Validar promociones
        if (!promociones) {
            resultado.innerHTML =
                '<p class="error"><strong>Error:</strong> Seleccione una opción de promociones.</p>';
            return;
        }

        // Validar guardar
        if (!guardar) {
            resultado.innerHTML =
                '<p class="error"><strong>Error:</strong> Seleccione si desea guardar la información.</p>';
            return;
        }

        // Si eligió NO guardar
        if (guardar.value === "No") {

            resultado.innerHTML =
                '<p class="error"><strong>Registro cancelado.</strong></p>';

            return;
        }

        // Registro exitoso
        resultado.innerHTML = `
            <h3>--- Información del Cliente ---</h3>

            <p>
                <strong>Nombre:</strong> ${nombre}
            </p>

            <p>
                <strong>Teléfono:</strong> ${telefono}
            </p>

            <p>
                <strong>Correo:</strong> ${correo}
            </p>

            <p>
                <strong>Destino:</strong> ${destino}
            </p>

            <p>
                <strong>Suscriptor de promociones:</strong>
                ${promociones.value}
            </p>

            <p class="exito">
                <strong>✓ Registro realizado correctamente.</strong>
            </p>
        `;

        // Limpiar formulario
        formulario.reset();

    });

});
