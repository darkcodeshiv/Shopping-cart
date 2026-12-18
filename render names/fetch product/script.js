const fetchBtn = document.getElementById("fetchBtn");
const productsContainer = document.getElementById("products");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const categoryFilter = document.getElementById("categoryFilter");

// Store all products
let allProducts = [];

// Fetch Products Function
async function fetchProducts() {

    try {
        // Show loading message
        loading.innerText = "Loading Products...";
        error.innerText = "";
        productsContainer.innerHTML = "";

        // API Request
        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        // Check API response
        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        // Convert response into JSON
        const products = await response.json();

        allProducts = products;

        // Hide loading message
        loading.innerText = "";

        // Display all products
        displayProducts(allProducts);

        // Create category dropdown
        displayCategories(allProducts);

    } catch (err) {

        loading.innerText = "";
        error.innerText = "Something went wrong! Please try again.";

        console.log(err);
    }
}

// Display Products Function
function displayProducts(products) {

    productsContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.title;

        const title = document.createElement("h3");
        title.innerText = product.title;

        const category = document.createElement("p");
        category.className = "category";
        category.innerText = product.category;

        const price = document.createElement("p");
        price.className = "price";
        price.innerText = "$" + product.price;

        const rating = document.createElement("p");
        rating.className = "rating";
        rating.innerText = "⭐ " + product.rating.rate +
            " (" + product.rating.count + " reviews)";

        // Add elements inside card
        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(category);
        card.appendChild(price);
        card.appendChild(rating);

        // Add card to container
        productsContainer.appendChild(card);
    });
}

// Display Categories Function
function displayCategories(products) {

    const categories = [
        ...new Set(products.map(product => product.category))
    ];

    categoryFilter.innerHTML =
        '<option value="all">All Categories</option>';

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;
        option.innerText = category;

        categoryFilter.appendChild(option);
    });
}

// Category Filter
categoryFilter.addEventListener("change", function () {

    const selectedCategory = categoryFilter.value;

    if (selectedCategory === "all") {

        displayProducts(allProducts);

    } else {

        const filteredProducts = allProducts.filter(product =>
            product.category === selectedCategory
        );

        displayProducts(filteredProducts);
    }
});

// Button Click Event
fetchBtn.addEventListener("click", fetchProducts);