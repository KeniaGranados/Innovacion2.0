/* =========================================
   INFINITY ROUTES
   SCRIPT.JS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const formulario =
        document.getElementById("formRegistro");

    const resultado =
        document.getElementById("resultado");


    formulario.addEventListener("submit", function (event) {

        event.preventDefault();


        // Obtener datos

        const nombre =
            document.getElementById("nombre").value.trim();

        const telefono =
            document.getElementById("telefono").value.trim();

        const correo =
            document.getElementById("correo").value.trim();

        const destino =
            document.getElementById("destino").value;


        const promociones =
            document.querySelector(
                'input[name="promociones"]:checked'
            );


        const guardar =
            document.querySelector(
                'input[name="guardar"]:checked'
            );


        // Mostrar resultado

        resultado.style.display = "block";


        // ==========================
        // VALIDACIONES
        // ==========================


        if (nombre === "") {

            resultado.innerHTML = `
                <p class="error">
                    ⚠️ Debe ingresar su nombre completo.
                </p>
            `;

            return;
        }


        if (telefono === "") {

            resultado.innerHTML = `
                <p class="error">
                    ⚠️ Debe ingresar su número telefónico.
                </p>
            `;

            return;
        }


        if (correo === "") {

            resultado.innerHTML = `
                <p class="error">
                    ⚠️ Debe ingresar su correo electrónico.
                </p>
            `;

            return;
        }


        if (destino === "") {

            resultado.innerHTML = `
                <p class="error">
                    ⚠️ Debe seleccionar un destino turístico.
                </p>
            `;

            return;
        }


        if (!promociones) {

            resultado.innerHTML = `
                <p class="error">
                    ⚠️ Indique si desea recibir promociones.
                </p>
            `;

            return;
        }


        if (!guardar) {

            resultado.innerHTML = `
                <p class="error">
                    ⚠️ Indique si desea guardar la información.
                </p>
            `;

            return;
        }


        // ==========================
        // REGISTRO CANCELADO
        // ==========================

        if (guardar.value === "No") {

            resultado.innerHTML = `
                <p class="error">
                    <strong>Registro cancelado.</strong>
                </p>

                <p>
                    La información no será guardada.
                </p>
            `;

            return;
        }


        // ==========================
        // REGISTRO EXITOSO
        // ==========================

        resultado.innerHTML = `

            <h3>
                ✓ Registro realizado correctamente
            </h3>

            <p>
                <strong>Nombre:</strong>
                ${nombre}
            </p>

            <p>
                <strong>Teléfono:</strong>
                ${telefono}
            </p>

            <p>
                <strong>Correo:</strong>
                ${correo}
            </p>

            <p>
                <strong>Destino:</strong>
                ${destino}
            </p>

            <p>
                <strong>Promociones:</strong>
                ${promociones.value}
            </p>

            <p class="exito">
                ✈️ Gracias por elegir INFINITY ROUTES.
                Pronto podremos brindarte información
                sobre tu destino.
            </p>

        `;


        // Limpiar formulario

        formulario.reset();

    });

});
