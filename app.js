// ========== CONFIGURACIÓN ==========
const SHEET_ID = "1fsRtSU7u3lNKrvfZzLDOWG_QOBkkNtjFAgLaiMEA-B8";
const TAB_NAME = "Hoja%201";
const WHATSAPP_NUMBER = "5491155714851";
// ===================================

const OPENSHEET_URL = `https://opensheet.elk.sh/${SHEET_ID}/${TAB_NAME}`;
const CARD_COLORS = ["pink-bg", "mint-bg", "peach-bg"];

// Convierte cualquier enlace compartido de Google Drive a enlace directo de imagen
function formatImageUrl(rawUrl) {
  if (!rawUrl) return "";
  const url = rawUrl.trim();

  // Soporta /file/d/ID/view, ?id=ID y /d/ID
  const driveMatch = url.match(/(?:\/d\/|[?&]id=)([a-zA-Z0-9_-]{20,})/);
  if (driveMatch && url.includes("drive.google.com")) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  }

  return url;
}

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

    container.innerHTML = products
      .map((product, index) => createProductCard(product, index))
      .join("");
  } catch (error) {
    console.error(error);
    container.innerHTML = `<p class="has-text-centered has-text-danger">Error al cargar los productos.</p>`;
  }
}

function createProductCard(product, index) {
  const rawPrice = String(product.price || "0").replace(/[^\d.,]/g, "");
  const price = Number(rawPrice).toLocaleString("es-AR");
  const message = encodeURIComponent(product.whatsapp_text || `Hola! Quiero el ${product.name}`);
  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  const bgClass = CARD_COLORS[index % CARD_COLORS.length];

  const imgUrl = formatImageUrl(product.image);
  const imageHtml = imgUrl
    ? `<img src="${imgUrl}" alt="${product.name}" onerror="this.outerHTML='<span class=\\'product-placeholder\\'>🧸</span>'">`
    : `<span class="product-placeholder">🧸</span>`;

  return `
    <div class="card product-card mb-4">
      <div class="card-content">
        <div class="media">
          <div class="media-left">
            <figure class="image is-96x96 product-img ${bgClass}">
              ${imageHtml}
            </figure>
          </div>
          <div class="media-content">
            <p class="title is-5 product-name">${product.name}</p>
            <p class="subtitle is-6 product-desc">${product.description || ""}</p>
            <p class="product-price">$${price} <span>ARS</span></p>
            <a href="${waLink}" class="button is-success is-rounded is-small whatsapp-btn" target="_blank" rel="noopener noreferrer">
              <span class="icon is-small"><i class="ph-duotone ph-whatsapp-logo"></i></span>
              <span>Encargar por WhatsApp</span>
            </a>

          </div>
        </div>
      </div>
    </div>
  `;
}

// Cargar productos
loadProducts();
