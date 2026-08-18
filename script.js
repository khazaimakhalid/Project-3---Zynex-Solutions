const API_URL = "https://dummyjson.com/products";

let allProducts = [];

const searchInput = document.querySelector("#searchInput");
const categorySelect = document.getElementById("categorySelect");
const productContainer = document.getElementById("productContainer");
const statusMessage = document.getElementById("statusMessage");

const productCount = document.getElementById("productCount");
const averagePrice = document.getElementById("averagePrice");
const totalValue = document.getElementById("totalValue");

const fetchProducts = async () => {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        allProducts = [...data.products];

        createCategories(allProducts);

        renderProducts(allProducts);

        statusMessage.textContent = "Products loaded successfully.";

    } catch (error) {

        statusMessage.textContent =
            `Error: ${error.message}`;

    }

};


const createCategories = (products) => {

    const categories = [
        ...new Set(
            products.map(({ category }) => category)
        )
    ];

    categories.forEach((category) => {

        const option = document.createElement("option");

        option.value = category;

        option.textContent = category;

        categorySelect.appendChild(option);

    });

};


const renderProducts = (products) => {

    productContainer.innerHTML = "";


    if (products.length === 0) {

        statusMessage.textContent = "No products found.";

        updateStatistics([]);

        return;
    }


    statusMessage.textContent =
        `${products.length} product(s) found.`;

    const productCards = products.map((product) => {

   
        const {
            title,
            price,
            category,
            thumbnail
        } = product;

        return `
            <div class="product-card">

                <img
                    src="${thumbnail}"
                    alt="${title}"
                >

                <h3>${title}</h3>

                <p class="category">
                    Category: ${category}
                </p>

                <p class="price">
                    $${price}
                </p>

            </div>
        `;

    });

    productContainer.innerHTML =
        productCards.join("");


    updateStatistics(products);

};

const filterProducts = () => {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedCategory =
        categorySelect.value;


    const filteredProducts = allProducts.filter(
        ({ title, category }) => {

            const matchesSearch =
                title.toLowerCase().includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            return matchesSearch && matchesCategory;
        }
    );


    renderProducts(filteredProducts);

};

const updateStatistics = (products) => {

    const total = products.reduce(
        (sum, { price }) => sum + price,
        0
    );


    const average =
        products.length > 0
            ? total / products.length
            : 0;


    productCount.textContent =
        products.length;

    averagePrice.textContent =
        average.toFixed(2);

    totalValue.textContent =
        total.toFixed(2);

};

searchInput.addEventListener(
    "input",
    filterProducts
);

categorySelect.addEventListener(
    "change",
    filterProducts
);

fetchProducts();