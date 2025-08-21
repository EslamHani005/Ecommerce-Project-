let xhr = new XMLHttpRequest();
xhr.open("GET", "products_64.json", true);

xhr.onload = function () {
    if (xhr.status === 200) {
        let products = JSON.parse(xhr.responseText);
        localStorage.setItem("Products", JSON.stringify(products));
        const urlParams = new URLSearchParams(window.location.search);
        const selectedCategory = urlParams.get("category");
        if (selectedCategory) {
            products = products.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
        }
        let divProducts = document.getElementById("carts");
        let cartproducts = document.getElementById("cartcheck");
        let proddet = document.getElementById("proddet");
        if (divProducts) {
            divProducts.innerHTML = "";
            products.forEach(product => {
                let card = document.createElement('div');
                card.className = "card";
                card.id = product.id;

                let title = document.createElement('h2');
                title.textContent = product.title;

                let price = document.createElement('h2');
                price.textContent = product.price + " EGP";

                let image = document.createElement('img');
                image.src = product.image;
                image.className = "scricss";
let rating=document.createElement("h4");
rating.textContent="Rating "+product.rating;
let left=document.createElement("h3");
left.textContent="Items Left "+product.left;
let cate=document.createElement("h5");
left.style.color="red";
cate.textContent=product.category;

                let button = document.createElement('button');
                button.className = "but";
                button.id = product.id;
                button.textContent = "Add To Cart";

                card.append(image, title, price,rating,left,cate, button);
                divProducts.appendChild(card);
                card.addEventListener("click", function () {
                    window.location.href = "productdetails.html?id=" + product.id;
                });
                button.addEventListener("click", function (event) {
                    event.stopPropagation();
                    let ids = JSON.parse(localStorage.getItem("ids")) || [];
                    let priceCart = JSON.parse(localStorage.getItem("price")) || 0;

                    if (!ids.includes(product.id)) {
                        ids.push(product.id);
                        priceCart += product.price;

                        localStorage.setItem("ids", JSON.stringify(ids));
                        localStorage.setItem("price", JSON.stringify(priceCart));
                        alert("Item Added To Cart");
                    } else {
                        alert("Item Already Added To Cart");
                    }
                });
            });
        }
        if (proddet) {
            const urlParams = new URLSearchParams(window.location.search);
            const productId = urlParams.get("id");
let dett=document.getElementById("detaails");
            if (productId) {
                let product = products.find(p => p.id == productId);
                if (product) {
                    let card = document.createElement('div');
                    card.className = "card-detail";

                    let title = document.createElement('h2');
                    title.textContent = product.title;

                    let price = document.createElement('h2');
                    price.textContent = product.price + " EGP";

                    let desc = document.createElement('h4');
                    desc.textContent = product.details+product.details+product.details+product.details+product.details+product.details+product.details+product.details+product.details+product.details+product.details;

                    let cate = document.createElement('h4');
                    cate.textContent = product.category;

                    let image = document.createElement('img');
                    image.src = product.image;
                    image.className = "scricss";
let rating=document.createElement("h4");
rating.textContent="Rating "+product.rating;
let left=document.createElement("h4");
left.textContent="Items Left "+product.left;
                    let button = document.createElement('button');
                    button.textContent = "Add To Cart";
                    button.className="but"

                    button.addEventListener("click", function () {
                        let ids = JSON.parse(localStorage.getItem("ids")) || [];
                        let priceCart = JSON.parse(localStorage.getItem("price")) || 0;

                        if (!ids.includes(product.id)) {
                            ids.push(product.id);
                            priceCart += product.price;

                            localStorage.setItem("ids", JSON.stringify(ids));
                            localStorage.setItem("price", JSON.stringify(priceCart));
                            alert("Item Added To Cart");
                        } else {
                            alert("Item Already Added To Cart");
                        }
                    });

                    card.append(image, title, price, cate,rating,left, button);
                    proddet.appendChild(card);
                    dett.appendChild(desc);
                }
            }
        }
        if (cartproducts) {
            let ids = JSON.parse(localStorage.getItem("ids")) || [];
            let totalPrice = JSON.parse(localStorage.getItem("price")) || 0;

            let totaal = document.createElement("h2");
            totaal.textContent =  totalPrice + " EGP";
            document.getElementById("totalpricesection").appendChild(totaal);

            ids.forEach(id => {
                let product = products.find(p => p.id == id);
                if (product) {
                    let cart = document.createElement('div');
                    cart.className = "cart_shop";

                    let title = document.createElement('h2');
                    title.textContent = product.title;

                    let price = document.createElement('h2');
                    price.textContent = product.price + " EGP";

                    let image = document.createElement('img');
                    image.src = product.image;
                    image.className = "scricss";

                    cart.append(image, title, price);
                    cartproducts.appendChild(cart);
                }
            });
        }
    }
};
xhr.send();
