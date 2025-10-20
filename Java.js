const reacciones = [
    { ecuacion: "H2 + O2 → H2O", correcta: ["2H2", "O2", "2H2O"] },
    { ecuacion: "Na + Cl2 → NaCl", correcta: ["2Na", "Cl2", "2NaCl"] },
    { ecuacion: "Fe + O2 → Fe2O3", correcta: ["4Fe", "3O2", "2Fe2O3"] },
    { ecuacion: "N2 + H2 → NH3", correcta: ["N2", "3H2", "2NH3"] },
    { ecuacion: "C + O2 → CO", correcta: ["2C", "O2", "2CO"] },
    { ecuacion: "Mg + O2 → MgO", correcta: ["2Mg", "O2", "2MgO"] },
    { ecuacion: "Ca + O2 → CaO", correcta: ["2Ca", "O2", "2CaO"] },
    { ecuacion: "Zn + HCl → ZnCl2 + H2", correcta: ["Zn", "2HCl", "ZnCl2 + H2"] },
    { ecuacion: "Al + O2 → Al2O3", correcta: ["4Al", "3O2", "2Al2O3"] },
    { ecuacion: "H2 + Cl2 → HCl", correcta: ["H2", "Cl2", "2HCl"] }
];
let reaccionActual = null;

function mostrarReaccionAleatoria() {
    const randomIndex = Math.floor(Math.random() * reacciones.length);
    reaccionActual = reacciones[randomIndex];
    document.getElementById("reaccionAleatoria").textContent = reaccionActual.ecuacion;
}

function verificarEcuacion() {
    if (!reaccionActual) return;

    const inputs = document.querySelectorAll(".inputs input");
    const valores = Array.from(inputs).map(input =>
        input.value.trim().replace(/₂/g, "2").replace(/₃/g, "3").toUpperCase()
    );
    const correctos = reaccionActual.correcta.map(c => c.toUpperCase());
    const resultado = document.getElementById("resultado");

    const esCorrecto = JSON.stringify(valores) === JSON.stringify(correctos);

    if (esCorrecto) {
        resultado.textContent = "Ecuación balanceada correctamente.";
        resultado.style.color = "green";
    } else {
        resultado.textContent = "Ecuación incorrecta o desbalanceada.";
        resultado.style.color = "red";
    }
}

window.addEventListener("DOMContentLoaded", () => {
    mostrarReaccionAleatoria();
    document.getElementById("verificar").addEventListener("click", verificarEcuacion);
});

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