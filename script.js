const form = document.getElementById("form");
const lista = document.getElementById("lista");
const balance = document.getElementById("balance");
const filtro = document.getElementById("filtro");
const toggleBtn = document.getElementById("toggleBtn");
const caja = document.getElementById("cajaTransacciones");

let transacciones = JSON.parse(localStorage.getItem("transacciones")) || [];

filtro.addEventListener("change", mostrarTransacciones);


toggleBtn.addEventListener("click", () => {
  caja.classList.toggle("hidden");

  toggleBtn.textContent = caja.classList.contains("hidden")
    ? "📂 Ver transacciones"
    : "📁 Ocultar transacciones";
});


form.addEventListener("submit", (e) => {
  e.preventDefault();

  const descripcion = document.getElementById("descripcion").value;
  const monto = parseFloat(document.getElementById("monto").value);
  const categoria = document.getElementById("categoria").value;

  const transaccion = {
    id: Date.now(),
    descripcion,
    monto,
    categoria
  };

  transacciones.push(transaccion);

  actualizarApp();
  form.reset();
});


function actualizarApp() {
  mostrarTransacciones();
  calcularBalance();
  localStorage.setItem("transacciones", JSON.stringify(transacciones));
}


function mostrarTransacciones() {
  lista.innerHTML = "";

  const formato = (num) => {
    return num.toLocaleString("es-DO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  let filtradas = transacciones;

  if (filtro.value === "ingresos") {
    filtradas = transacciones.filter(t => t.monto > 0);
  } else if (filtro.value === "gastos") {
    filtradas = transacciones.filter(t => t.monto < 0);
  }

  filtradas.forEach((t) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="info">
        <span class="desc">${t.descripcion}</span>
        <span class="monto">$${formato(t.monto)}</span>
        <span class="categoria">${t.categoria || "sin categoría"}</span>
      </div>

      <button class="delete-btn" onclick="animarEliminar(${t.id}, this)">
        <svg viewBox="0 0 24 24" class="icon">
          <path 
            d="M6 7h12M9 7V5h6v2m-7 0v12m4-12v12m4-12v12M5 7h14l-1 14H6L5 7z"
            stroke="currentColor"
            fill="none"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    `;

    li.style.borderLeft = t.monto < 0
      ? "5px solid #ff4d4d"
      : "5px solid #00c853";

    lista.appendChild(li);
  });
}


function calcularBalance() {
  const total = transacciones.reduce((acc, t) => acc + t.monto, 0);
  balance.textContent = total.toLocaleString("es-DO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function eliminar(id) {
  transacciones = transacciones.filter(t => t.id !== id);
  actualizarApp();
}


function animarEliminar(id, boton) {
  const li = boton.parentElement;

  li.style.transition = "0.3s";
  li.style.opacity = "0";
  li.style.transform = "translateX(50px)";

  setTimeout(() => {
    eliminar(id);
  }, 300);
}

// Inicializar app
actualizarApp();