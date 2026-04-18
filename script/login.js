document.getElementById('signin-btn').addEventListener('click',function(){

    const inputAdmin=document.getElementById("input-ad")
    const getAdValue=inputAdmin.value;
    const inputPass=document.getElementById("input-pass")
    const passValue=inputPass.value;
    if(getAdValue==="admin" && passValue==="admin123"){
        alert("login successfully")
        window.location.assign("/home.html")

    }
    else{
        alert("login fail")
        return;
    }
})




