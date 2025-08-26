let username=document.querySelector("#username");
let password=document.querySelector("#password");
let email=document.querySelector("#email");
let registerBtn=document.querySelector("#sigin-up");

registerBtn.addEventListener("click",function(e){
    e.preventDefault();
if(username.value==="" || password.value==="" || email.value===""){
    alert("please fill all fields");
}else{
    localStorage.setItem("username",username.value);
    localStorage.setItem("password",password.value);
    localStorage.setItem("email",email.value);

    alert("you have successfully registered");
    setTimeout(function(){

        window.location.href="login.html";
    },1500)
}
})