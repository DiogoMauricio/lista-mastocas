const ITEMS_PER_PAGE = 10;
let razas = [];
let currentPage = 1;

async function cargarRazas() {
    const res = await fetch('/data/razas.json');
    razas = await res.json();
    mostrarPagina(1);
    crearPaginacion();
}

function mostrarPagina(page) {
    currentPage = page;
    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    const razasPagina = razas.slice(start, end);
    const contenedor = document.getElementById('razas-list');
    contenedor.innerHTML = '';
    razasPagina.forEach(r => {
        contenedor.innerHTML += `
            <div class="raza-item">
                <strong>${r.nombre}</strong> - Peso: ${r.peso}, Tamaño: ${r.tamano}, Edad: ${r.edad}
            </div>
        `;
    });
}

function crearPaginacion() {
    const totalPages = Math.ceil(razas.length / ITEMS_PER_PAGE);
    const pagDiv = document.getElementById('pagination');
    pagDiv.innerHTML = '';
    for (let i = 1; i <= totalPages; i++) {
        pagDiv.innerHTML += `<button onclick="mostrarPagina(${i})" ${i === currentPage ? 'disabled' : ''}>${i}</button>`;
    }
}

document.addEventListener('DOMContentLoaded', cargarRazas);
