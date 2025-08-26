let username=document.querySelector("#username");
let password=document.querySelector("#password");
let loginBtn=document.querySelector("#sigin-in");

    let getdUsername = localStorage.getItem("username");
    let getPassword = localStorage.getItem("password");

loginBtn.addEventListener("click",function(e){
    e.preventDefault();
  

    if(username.value === "" || password.value === ""){
        alert("Please fill all fields");
        
    } else{
        if(getdUsername && getdUsername.trim() === username.value.trim() && getPassword &&getPassword.trim() === password.value.trim()){
            setTimeout(function(){
                window.location.href = "index.html";
            }, 1500);
        }else{
            alert("Invalid username or password");
        }
    }
});