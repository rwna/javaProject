
// 



// ================= USER INFO & LOGOUT ================= 
let userinfo = document.querySelector("#user-info"); 
let userdata = document.querySelector("#user"); 
let links = document.querySelector("#links"); 

if(localStorage.getItem("username")){ 
    links.remove(); 
    userinfo.style.display = "inline-flex"; 
    userdata.innerHTML = localStorage.getItem("username"); 
} 

let logoutBtn = document.querySelector("#logout"); 
logoutBtn.addEventListener("click", function(){ 
    localStorage.clear(); 
    setTimeout(() => { window.location.href = "login.html"; }, 500); 
}); 

// ================= PRODUCTS DATA ================= 
let allproducts = document.querySelector(".products .row"); 
let products = [ 
    {id:1, title:"bracelet", price:100, category:"accessories", imageUrl:"images/br2.jpg", count:1}, 
    {id:2, title:"nail polish", price:50, category:"makeup", imageUrl:"images/nailpolish.jpg", count:1}, 
    {id:3, title:"sun screen", price:280, category:"skincare", imageUrl:"images/prod8.jpg", count:1}, 
    {id:4, title:"blush", price:80, category:"makeup", imageUrl:"images/makeup.jpg", count:1}, 
    {id:5, title:"body oil", price:257, category:"skincare", imageUrl:"images/prod51.jpg", count:1}, 
    {id:6, title:"neckles", price:25, category:"accessories", imageUrl:"images/neck2.jpg", count:1}, 
    {id:7, title:"eyeshadow", price:134, category:"makeup", imageUrl:"images/eyeshadow.jpg", count:1}, 
    {id:8, title:"mascara", price:190, category:"makeup", imageUrl:"images/masacra.jpg", count:1}, 
    {id:9, title:"waiting cream", price:190, category:"skincare", imageUrl:"images/prod2.jpg", count:1} 
]; 

// ================= CART & FAVORITES ================= 
let badge = document.querySelector(".badge"); 
let cartProductsdiv = document.querySelector(".carts-prod div"); 
let addedItem = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : []; 
let favoriteProducts = localStorage.getItem("favoriteProducts") ? JSON.parse(localStorage.getItem("favoriteProducts")) : []; 

// ================= DISPLAY PRODUCTS ================= 
function displayProducts(productArray = products){ 
    let y = productArray.map(item => { 
        let isFavorite = favoriteProducts.find(p => p.id === item.id); 
        let inCart = addedItem.find(p => p.id === item.id); 
        return ` 
        <div class="col-lg-4 col-md-6 col-sm-12"> 
            <div class="products-item" data-id="${item.id}"> 
                <img src="${item.imageUrl}" alt=""> 
                <div class="products-des text-center"> 
                    <h2>${item.title}</h2> 
                    <p>price: $${item.price}</p> 
                    <p>category: ${item.category}</p> 
                </div> 
                <div class="products-action text-center"> 
                    <i class="fa fa-heart" aria-hidden="true" style="color:${isFavorite ? 'red' : ''}"></i> 
                    <button class="btn addto-cart-btn" data-id="${item.id}" 
                        style="background-color:${inCart ? '#770e60' : 'rgb(226, 15, 79)'}; color:#fff;"> 
                        ${inCart ? "remove from cart" : "add to cart"} 
                    </button> 
                </div> 
            </div> 
        </div>`; 
    }); 
    allproducts.innerHTML = y.join(''); 
} 
displayProducts(); // العرض الأولي فقط

// ================= FAVORITES HANDLER ================= 
allproducts.addEventListener("click", function(e){ 
    if(e.target.classList.contains("fa-heart")){ 
         if(!localStorage.getItem("username")){
            window.location.href = "register.html";
            return; // يمنع تنفيذ أي كود تاني
        }

        let id = parseInt(e.target.closest(".products-item").dataset.id); 
        let product = products.find(p => p.id === id); 
        let exists = favoriteProducts.find(p => p.id === id); 

        if(exists){ 
            favoriteProducts = favoriteProducts.filter(p => p.id !== id); 
            e.target.style.color = ""; 
        } else { 
            favoriteProducts.push(product); 
            e.target.style.color = "red"; 
        } 
        localStorage.setItem("favoriteProducts", JSON.stringify(favoriteProducts)); 
    } 
}); 

// ================= ADD / REMOVE TO CART WITH COLORS ================= 
allproducts.addEventListener("click", function(e){ 
    if(e.target.classList.contains("addto-cart-btn")){ 
      // ===== تحقق من تسجيل الدخول =====
        if(!localStorage.getItem("username")){
            window.location.href = "register.html";
            return; // يمنع تنفيذ أي كود تاني
        }

        let id = parseInt(e.target.dataset.id);  
        let product = products.find(p => p.id === id);  
        let exists = addedItem.find(p => p.id === id);  
 

        if(exists){  
            addedItem = addedItem.filter(p => p.id !== id);  
            e.target.innerText = "add to cart"; 
            e.target.style.setProperty("background-color", "rgb(226, 15, 79)", "important"); // Add

            e.target.style.setProperty("color", "#fff", "important"); 
        } else {  
            addedItem.push({...product, count:1});  
            e.target.innerText = "remove from cart"; 
            e.target.style.setProperty("background-color", "#770e60", "important"); // Remove
            e.target.style.setProperty("color", "#fff", "important"); 
        }  

        localStorage.setItem("ProductsInCart", JSON.stringify(addedItem)); 
        updateCartDropdown(); // تحديث الكارت فقط
    }  
}); 

// ================= UPDATE CART ================= 
function updateCartDropdown(){  
    cartProductsdiv.innerHTML = '';  
    addedItem.forEach(item => {  
        cartProductsdiv.innerHTML += ` 
        <div class="cart-item" data-id="${item.id}">  
            <div class="cart-info">  
                <p style="float:left;">${item.title}</p>  
                <p style="float:right;">price: $<span class="total">${item.price * item.count}</span></p>  
                <div style="clear:both;"></div>  
                <div class="cart-actions">  
                    <button class="btn btn-sm btn-plus">+</button>  
                    <span class="count">${item.count}</span>  
                    <button class="btn btn-sm btn-minus">-</button>  
                </div>  
            </div>  
        </div>`;  
    });  

    badge.style.display = addedItem.length ? "block" : "none";  
    badge.innerText = addedItem.reduce((acc,p)=>acc+p.count, 0);  

    cartProductsdiv.querySelectorAll(".btn-plus").forEach(btn => {  
        btn.onclick = function(e){  
            e.stopPropagation();
            let itemDiv = this.closest(".cart-item"); 
            let id = parseInt(itemDiv.dataset.id);  
            let product = addedItem.find(p => p.id === id); 
            product.count++;  
            itemDiv.querySelector(".count").innerText = product.count; 
            itemDiv.querySelector(".total").innerText = product.price * product.count; 
            badge.innerText = addedItem.reduce((acc,p)=>acc+p.count, 0); 
            localStorage.setItem("ProductsInCart", JSON.stringify(addedItem)); 
        };  
    });  

    cartProductsdiv.querySelectorAll(".btn-minus").forEach(btn => {  
        btn.onclick = function(e){  
            e.stopPropagation();  
            let itemDiv = this.closest(".cart-item"); 
            let id = parseInt(itemDiv.dataset.id);  
            let product = addedItem.find(p => p.id === id);  
            product.count--;  

            if(product.count < 1){  
                addedItem = addedItem.filter(p => p.id !== id);  
                itemDiv.remove();  
            } else { 
                itemDiv.querySelector(".count").innerText = product.count; 
                itemDiv.querySelector(".total").innerText = product.price * product.count; 
            } 

            badge.innerText = addedItem.reduce((acc,p)=>acc+p.count, 0); 
            badge.style.display = addedItem.length ? "block" : "none";  
            localStorage.setItem("ProductsInCart", JSON.stringify(addedItem)); 
        };  
    });  
} 

// ================= CART DROPDOWN ================= 
let cartProducts = document.querySelector(".carts-prod"); 
let shoppingCart = document.querySelector(".shopping-cart"); 
shoppingCart.addEventListener("click", function(){ 
    cartProducts.style.display = (cartProducts.style.display=="block") ? "none" : "block"; 
}); 

// ================= SEARCH ================= 
let searchInput = document.querySelector(".search-content input"); 
let searchSelect = document.querySelector("#sel1"); 
searchInput.addEventListener("input", function(){ 
    let query = searchInput.value.toLowerCase().trim(); 
    let filterType = searchSelect.value; 
    let filteredProducts = products.filter(product => { 
        if(filterType === "search by product name") return product.title.toLowerCase().includes(query); 
        if(filterType === "search by category") return product.category.toLowerCase().includes(query); 
    }); 
    displayProducts(filteredProducts); 
}); 

// ================= INITIALIZE CART ================= 
updateCartDropdown();
