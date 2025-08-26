
/// ================= INITIALIZATION =================
let cartContainer = document.querySelector("#cart-container .row ");
let totalPriceEl = document.getElementById("total-price");
let favoriteGrid = document.querySelector("#favorite-grid .row");
let cartCountEl = document.getElementById("cart-count");


let addedItem = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];
let favoriteProducts = localStorage.getItem("favoriteProducts") ? JSON.parse(localStorage.getItem("favoriteProducts")) : [];

// ================= RENDER CART =================
function renderCart() {
    cartContainer.innerHTML = '';
    let totalPrice = 0;

    addedItem.forEach(item => {
        totalPrice += item.price * item.count;
        cartContainer.innerHTML += `
           <div class="col-lg-6 col-md-6 col-sm-12">
        <div class="cart-item" data-id="${item.id}" style="display:flex; margin-bottom:10px; padding:10px; background:#fff; box-shadow:0 2px 8px rgba(0,0,0,0.1);">
            <img src="${item.imageUrl}" alt="${item.title}" style="width:80px; height:80px; object-fit:cover; margin-right:10px;">
            <div style="flex:1">
                <h4>${item.title}</h4>
                <p>Category: ${item.category}</p>
                <p>Price: $<span class="item-total">${item.price * item.count}</span></p>
                <div class="cart-actions" style=" gap:5px; margin-top:5px;"> 
               <div style="diplay=flex">
    <button class="btn btn-sm btn-plus" style="border:1px solid #ccc; padding:2px 6px;">+</button> 
    <span class="count">${item.count}</span> 
    <button class="btn btn-sm btn-minus" style="border:1px solid #ccc; padding:2px 6px;">-</button> 
   </div>
   <div>
    <button class="btn btn-sm btn-remove">Remove</button>
    </div> 
</div>

            </div>
        </div>`;
    });

    totalPriceEl.innerText = totalPrice;

    cartCountEl.innerText = addedItem.reduce((sum, item) => sum + item.count, 0);



    // ADD + / - BUTTON LOGIC
    cartContainer.querySelectorAll(".btn-plus").forEach(btn => {
        btn.onclick = function(){
            let id = parseInt(this.closest(".cart-item").dataset.id);
            let product = addedItem.find(p => p.id === id);
            product.count++;
            saveAndRender();
        };
    });

    cartContainer.querySelectorAll(".btn-minus").forEach(btn => {
        btn.onclick = function(){
            let id = parseInt(this.closest(".cart-item").dataset.id);
            let product = addedItem.find(p => p.id === id);
            product.count--;
            if(product.count < 1){
                addedItem = addedItem.filter(p => p.id !== id);
            }
            saveAndRender();
        };
    });

    
    // REMOVE BUTTON LOGIC
cartContainer.querySelectorAll(".btn-remove").forEach(btn => { 
    btn.onclick = function(){ 
        let id = parseInt(this.closest(".cart-item").dataset.id); 
        addedItem = addedItem.filter(p => p.id !== id); 
        saveAndRender(); 
    }; 
});

}

// ================= RENDER FAVORITES =================
function renderFavorites() {
    favoriteGrid.innerHTML = '';
    favoriteProducts.forEach(item => {
        favoriteGrid.innerHTML += `
           <div class="col-lg-4 col-md-6 col-sm-12">
        <div class="favorite-item" data-id="${item.id}" style="">
            <img src="${item.imageUrl}" alt="${item.title}" >
                <h3>${item.title}</h3>
                 <p>category: ${item.category}</p>
            <i class="fa fa-heart remove-favorite" style="color:red; cursor:pointer;"></i>
        </div>`;
    });

    // REMOVE FROM FAVORITES
    favoriteGrid.querySelectorAll(".remove-favorite").forEach(btn => {
        btn.onclick = function(){
            let id = parseInt(this.closest(".favorite-item").dataset.id);
            favoriteProducts = favoriteProducts.filter(p => p.id !== id);
            localStorage.setItem("favoriteProducts", JSON.stringify(favoriteProducts));
            renderFavorites();
        };
    });
}

// ================= SAVE AND RENDER =================
function saveAndRender() {
    localStorage.setItem("ProductsInCart", JSON.stringify(addedItem));
    renderCart();
}

// ================= INITIAL RENDER =================
renderCart();
renderFavorites();
