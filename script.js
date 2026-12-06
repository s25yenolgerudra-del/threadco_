
document.addEventListener("DOMContentLoaded", function () {

    // CART SYSTEM
    const cartCount = document.querySelector("#cartCount");
    const cartButtons = document.querySelectorAll(".add-to-cart");

    let cartTotal = Number(localStorage.getItem("threadcoCart")) || 0;

    function updateCart() {
        if (cartCount) {
            cartCount.textContent = cartTotal;
        }

        localStorage.setItem("threadcoCart", cartTotal);
    }

    updateCart();

    cartButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            cartTotal++;
            updateCart();

            const oldText = button.textContent;
            button.textContent = "Added! ✓";
            button.disabled = true;

            setTimeout(function () {
                button.textContent = oldText;
                button.disabled = false;
            }, 1000);
        });
    });


    // PRODUCT SEARCH, FILTER AND SORT
    const productContainer = document.querySelector(".product-list");
    const searchInput = document.querySelector("#productSearch");
    const categoryFilter = document.querySelector("#categoryFilter");
    const sortSelect = document.querySelector("#sortProducts");

    if (productContainer) {

        const products = Array.from(
            productContainer.querySelectorAll(".product-card")
        );

        function filterAndSortProducts() {

            const searchText = searchInput
                ? searchInput.value.toLowerCase().trim()
                : "";

            const selectedCategory = categoryFilter
                ? categoryFilter.value.toLowerCase()
                : "all";

            products.forEach(function (product) {

                const productName = product.textContent.toLowerCase();

                const productCategory = (
                    product.dataset.category || "all"
                ).toLowerCase();

                const matchesSearch = productName.includes(searchText);

                const matchesCategory =
                    selectedCategory === "all" ||
                    productCategory === selectedCategory;

                product.style.display =
                    matchesSearch && matchesCategory ? "" : "none";
            });

            if (sortSelect) {

                const visibleProducts = products.filter(function (product) {
                    return product.style.display !== "none";
                });

                visibleProducts.sort(function (a, b) {

                    const priceA = Number(a.dataset.price) || 0;
                    const priceB = Number(b.dataset.price) || 0;

                    if (sortSelect.value === "low-high") {
                        return priceA - priceB;
                    }

                    if (sortSelect.value === "high-low") {
                        return priceB - priceA;
                    }

                    return 0;
                });

                visibleProducts.forEach(function (product) {
                    productContainer.appendChild(product);
                });
            }
        }

        if (searchInput) {
            searchInput.addEventListener("input", filterAndSortProducts);
        }

        if (categoryFilter) {
            categoryFilter.addEventListener("change", filterAndSortProducts);
        }

        if (sortSelect) {
            sortSelect.addEventListener("change", filterAndSortProducts);
        }
    }


    // NEWSLETTER FORM
    const newsletterForm = document.querySelector("#newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!newsletterForm.checkValidity()) {
                newsletterForm.reportValidity();
                return;
            }

            alert("Thank you for subscribing to ThreadCo!");

            newsletterForm.reset();
        });
    }


    // CONTACT FORM
    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            alert(
                "Thank you for contacting ThreadCo! A backend is needed to receive your message."
            );

            contactForm.reset();
        });
    }


    // MOBILE NAVIGATION
    const menuButton = document.querySelector("#menuToggle");
    const navigation = document.querySelector("#mainNav");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            navigation.classList.toggle("nav-open");

            const isOpen = navigation.classList.contains("nav-open");

            menuButton.setAttribute("aria-expanded", String(isOpen));

            menuButton.textContent = isOpen ? "✕" : "☰";
        });
    }

});
