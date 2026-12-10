import { addToCart } from "./addToCart.js";
import { homeQuantityToggle } from "./homeQuantityToggle.js";

const productContainer = document.querySelector("#productsContainer");
const productTemplate = document.querySelector("#productTemplate");
const searchInput = document.querySelector("#productSearch");
const categoryFilter = document.querySelector("#categoryFilter");

let allProducts = [];

const renderProducts = (products) => {
    productContainer.innerHTML = ""; // Clear the container before rendering new products

    if (products.length === 0) {
        productContainer.innerHTML = "<h3>No products found!</h3>";
        return;
    };



    products.forEach ((curElem) => {
        const {id, name, category, brand, price, stock, description, image} = curElem;

        const productClone = document.importNode(productTemplate.content, true);    // The document.importNode() method to clone the content of a <template> element.   importNode() is a method of the document object. It is used for import a node from another document or from a <template> element.

        productClone.querySelector(".productName").textContent = name;
        productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);
        productClone.querySelector(".productImage").src = image;
        productClone.querySelector(".productImage").alt = name;
        productClone.querySelector(".category").textContent = category;
        productClone.querySelector(".productDescription").textContent = description;
        productClone.querySelector(".productStock").textContent = stock;
        productClone.querySelector(".productPrice").textContent = `₹${price}`;
        productClone.querySelector(".productActualPrice").textContent = `₹${price*4}`;
        

        productClone.querySelector(".stockElement").addEventListener("click", (event) => {
            homeQuantityToggle(event, id, stock);
        })


        productClone.querySelector(".add-to-cart-button").addEventListener("click", (event) => {
            addToCart(event, id, stock);
        })


        productContainer.append(productClone);

    })
};

const filterProducts = () => {
    const searchValue = searchInput?.value.toLowerCase().trim() || "";

    const selectedCategory = categoryFilter?.value || "all";

    const filteredProducts = allProducts.filter((product) => {

        const matchesSearch =
            String(product.name || "").toLowerCase().includes(searchValue) ||
            String(product.brand || "").toLowerCase().includes(searchValue) ||
            String(product.category || "").toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });
    renderProducts(filteredProducts);
}


// Show All Products
export const showProductContainer = (products) => {
    if (!products || !productContainer || !productTemplate) {
        return false;
    }

    allProducts = products;
    renderProducts(allProducts);
};

// Live Product Search
searchInput?.addEventListener("input", filterProducts);
    

// Category Filter
categoryFilter?.addEventListener("change", filterProducts);
    
