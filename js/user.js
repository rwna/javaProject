let userinfo = document.querySelector("#user-info");
let userdata=document.querySelector("#user");
let links=document.querySelector("#links");

if(localStorage.getItem("username")){
    userdata.innerHTML = localStorage.getItem("username");
    links.remove();
    userinfo.style.display = "flex";
}

let logoutBtn = document.querySelector("#logout");
logoutBtn.addEventListener("click", function(){
    localStorage.clear();
    setTimeout(function(){
        window.location.href = "login.html";
    }, 1500);
})