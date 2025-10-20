const reacciones = [ 
    { ecuacion: "Zn + HCl → ZnCl<sub>2</sub> + H<sub>2</sub>", correcta: ["Zn", "2HCl", "ZnCl2 + H2"] },
    { ecuacion: "Cu + O<sub>2</sub> → CuO", correcta: ["2Cu", "O2", "2CuO"] },
    { ecuacion: "Fe + HCl → FeCl<sub>2</sub> + H<sub>2</sub>", correcta: ["Fe", "2HCl", "FeCl2 + H2"] },
    { ecuacion: "Mg + O<sub>2</sub> → MgO", correcta: ["2Mg", "O2", "2MgO"] },
    { ecuacion: "Al + O<sub>2</sub> → Al<sub>2</sub>O<sub>3</sub>", correcta: ["4Al", "3O2", "2Al2O3"] },
    { ecuacion: "Na + H<sub>2</sub>O → NaOH + H<sub>2</sub>", correcta: ["2Na", "2H2O", "2NaOH + H2"] },
    { ecuacion: "Ca + H<sub>2</sub>O → Ca(OH)<sub>2</sub> + H<sub>2</sub>", correcta: ["Ca", "2H2O", "Ca(OH)2 + H2"] },
    { ecuacion: "Fe + O<sub>2</sub> → Fe<sub>2</sub>O<sub>3</sub>", correcta: ["4Fe", "3O2", "2Fe2O3"] }
];

let reaccionActual = null;

function mostrarReaccionAleatoria() {
    const randomIndex = Math.floor(Math.random() * reacciones.length);
    reaccionActual = reacciones[randomIndex];

    const contenedor = document.getElementById("reaccionAleatoria");
    contenedor.innerHTML = reaccionActual.ecuacion;

    const inputContainer = document.querySelector(".inputs");
    inputContainer.innerHTML = `
        <input type="text" placeholder="Reactivo 1">
        <span>+</span>
        <input type="text" placeholder="Reactivo 2">
        <span>→</span>
        <input type="text" placeholder="Producto(s)">
    `;
}

function verificarEcuacion() {
    if (!reaccionActual) return;

    const inputs = document.querySelectorAll(".inputs input");
    const valores = Array.from(inputs).map(input =>
        input.value.trim().toUpperCase()
    );
    const correctos = reaccionActual.correcta.map(c => c.toUpperCase());
    const resultado = document.getElementById("resultado");

    const esCorrecto = JSON.stringify(valores) === JSON.stringify(correctos);

    if (esCorrecto) {
        resultado.textContent = "✅ ¡Ecuación redox balanceada correctamente!";
        resultado.style.color = "green";
    } else {
        resultado.textContent = "❌ Ecuación incorrecta o desbalanceada.";
        resultado.style.color = "red";
    }
}

// === PIZARRA INTERACTIVA ===
(function () {
    const btnPizarra = document.getElementById("btnPizarra");
    const zona = document.getElementById("zonaPizarra");

    let canvas = null;
    let ctx = null;
    let dibujando = false;
    let modoBorrar = false;

    function crearPizarra() {
        zona.innerHTML = "";

        canvas = document.createElement("canvas");
        canvas.width = 700;
        canvas.height = 350;
        canvas.classList.add("pizarra");
        zona.appendChild(canvas);

        const controles = document.createElement("div");
        controles.classList.add("pizarra-controles");

        const btnBorrarManual = document.createElement("button");
        btnBorrarManual.textContent = "Borrar manualmente";

        const btnBorrarTodo = document.createElement("button");
        btnBorrarTodo.textContent = "Borrar todo";

        const btnQuitar = document.createElement("button");
        btnQuitar.textContent = "Quitar pizarra";

        controles.append(btnBorrarManual, btnBorrarTodo, btnQuitar);
        zona.appendChild(controles);

        ctx = canvas.getContext("2d");

        function comenzar(e) {
            dibujando = true;
            ctx.beginPath();
            const rect = canvas.getBoundingClientRect();
            ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
        }

        function dibujar(e) {
            if (!dibujando) return;
            const rect = canvas.getBoundingClientRect();
            ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
            ctx.strokeStyle = modoBorrar ? "#fff" : "#000";
            ctx.lineWidth = modoBorrar ? 24 : 2;
            ctx.lineCap = "round";
            ctx.stroke();
        }

        function detener() {
            dibujando = false;
            ctx.beginPath();
        }

        canvas.addEventListener("pointerdown", comenzar);
        canvas.addEventListener("pointermove", dibujar);
        canvas.addEventListener("pointerup", detener);
        canvas.addEventListener("pointerleave", detener);

        btnBorrarManual.addEventListener("click", () => {
            modoBorrar = !modoBorrar;
            btnBorrarManual.style.background = modoBorrar ? "#ffb347" : "";
        });

        btnBorrarTodo.addEventListener("click", () => ctx.clearRect(0, 0, canvas.width, canvas.height));
        btnQuitar.addEventListener("click", quitarPizarra);

        btnPizarra.textContent = "Quitar pizarra";
    }

    function quitarPizarra() {
        zona.innerHTML = "";
        canvas = null;
        ctx = null;
        dibujando = false;
        modoBorrar = false;
        btnPizarra.textContent = "Añadir pizarra";
    }

    btnPizarra.addEventListener("click", () => {
        if (zona.querySelector("canvas")) {
            quitarPizarra();
        } else {
            crearPizarra();
        }
    });
})();

window.addEventListener("DOMContentLoaded", () => {
    mostrarReaccionAleatoria();
    document.getElementById("verificar").addEventListener("click", verificarEcuacion);
});
