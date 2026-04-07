function togglepassword(){
    let pass= document.getElementById("password");
    let icon=document.getElementById("eyeicon");

    if(pass.type=== "password") {
        pass.type="text";
        icon.src="https://cdn-icons-png.flaticon.com/128/10812/10812267.png"
    } else {
pass.type="password";
icon.src=//cdn-icons-png.flaticon.com/128/159/159604.png
    }
}

document.getElementById("loginForm").addEventListener("submit",function(){
    alert("login berhasil");
    this.reset();
    
}