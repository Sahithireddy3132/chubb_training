
const API_URL = "https://dummyjson.com/products?limit=12";

async function loadProducts() {
    const container = document.getElementById("productContainer");
    const status = document.getElementById("status");
    const button = document.getElementById("loadBtn");

    if (!container || !status || !button) {
        console.error("HTML elements are missing. Check your IDs.");
        return;
    }

    button.disabled = true;
    button.textContent = "Loading...";
    status.textContent = "Fetching products...";
    container.innerHTML = "";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("API error: " + response.status);
        }

        const data = await response.json();

        if (!Array.isArray(data.products)) {
            throw new Error("Products array not found");
        }

        const products = data.products;

        products.forEach(product => {
            const card = document.createElement("div");
            card.className = "card";

            const imageBox = document.createElement("div");
            imageBox.className = "image-box";

            const img = document.createElement("img");
            img.src = product.thumbnail || product.images?.[0] || "";
            img.alt = product.title;
            img.loading = "lazy";

            img.onerror = function () {
                if (product.images?.[0] && img.src !== product.images[0]) {
                    img.src = product.images[0];
                } else {
                    img.alt = "Image unavailable";
                }
            };

            imageBox.appendChild(img);

            const details = document.createElement("div");
            details.className = "details";

            const category = document.createElement("span");
            category.className = "category";
            category.textContent = product.category;

            const title = document.createElement("h3");
            title.textContent = product.title;

            const brand = document.createElement("p");
            brand.textContent = product.brand || "Generic";

            const rating = document.createElement("div");
            rating.className = "rating";
            rating.textContent = "★ " + product.rating + " / 5";

            const priceRow = document.createElement("div");
            priceRow.className = "price-row";

            const price = document.createElement("span");
            price.className = "price";
            price.textContent = "$" + product.price.toFixed(2);

            const stock = document.createElement("span");
            stock.className = "stock";
            stock.textContent = product.availabilityStatus;

            if (product.stock <= 0) {
                stock.classList.add("out");
            }

            priceRow.append(price, stock);

            const footer = document.createElement("div");
            footer.className = "card-footer";
            footer.textContent = "Product ID: #" + product.id;

            details.append(category, title, brand, rating, priceRow, footer);
            card.append(imageBox, details);
            container.appendChild(card);
        });

        status.textContent = products.length + " products loaded successfully!";

        console.log("Products loaded:", products);

    } catch (error) {
        console.error("Error loading products:", error);
        status.textContent = "Error: " + error.message;

        container.textContent = "Unable to load products. Please try again.";

    } finally {
        button.disabled = false;
        button.textContent = "Load Products";
    }
}


