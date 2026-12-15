// ========== CONFIGURACIÓN ==========
const SHEET_ID = "1fsRtSU7u3lNKrvfZzLDOWG_QOBkkNtjFAgLaiMEA-B8";
const TAB_NAME = "Hoja%201"; // o el nombre de la pestaña, por ejemplo "Productos"
const WHATSAPP_NUMBER = "5491155714851"; // tu número sin + ni espacios
// ===================================

const OPENSHEET_URL = `https://opensheet.elk.sh/${SHEET_ID}/${TAB_NAME}`;

async function loadProducts() {
  const container = document.getElementById("products");

  try {
    const response = await fetch(OPENSHEET_URL);
    if (!response.ok) throw new Error("No se pudo acceder al Sheet");

    const products = await response.json();

    if (!products || products.length === 0) {
      container.innerHTML = `<p class="has-text-centered">No hay productos todavía.</p>`;
      return;
    }

    container.innerHTML = products.map(product => createProductCard(product)).join("");
  } catch (error) {
    console.error(error);
    container.innerHTML = `<p class="has-text-centered has-text-danger">Error al cargar los productos.</p>`;
  }
}

function createProductCard(product) {
  const rawPrice = String(product.price || "0").replace(/[^\d.,]/g, "");
  const price = Number(rawPrice).toLocaleString("es-AR");
  const message = encodeURIComponent(product.whatsapp_text || `Hola! Quiero el ${product.name}`);
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

    const imageHtml = product.image
    ? `<img src="${product.image}" alt="${product.name}">`
    : `<span class="product-placeholder">🧸</span>`;

  return `
    <div class="card product-card mb-4">
      <div class="card-content">
        <div class="media">
          <div class="media-left">
            <figure class="image is-96x96 product-img pink-bg">
              ${imageHtml}
            </figure>
          </div>
          <div class="media-content">
            <p class="title is-5 product-name">${product.name}</p>
            <p class="subtitle is-6 product-desc">${product.description || ""}</p>
            <p class="product-price">$${price} <span>ARS</span></p>
            <a href="${waLink}" class="button is-success is-rounded is-small whatsapp-btn" target="_blank" rel="noopener noreferrer">
              Encargar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Cargar productos
loadProducts();
