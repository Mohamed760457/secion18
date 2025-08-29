

//string method 
// var y = x.length;
// var y = x.indexOf("l",2);
// var y = x.lastIndexOf("l",1);
// var y = x.slice(z,z+5);
// var y = x.toUpperCase();
// var y = x.toLowerCase();
// var y = x.trim();
// var y = x.replace(/WoR/ig,"ali");
// var y = x.charAt(4);

// var x = "Hello world!";

// console.log(y);

//==========================================================

function getValid(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class","alert alert-danger text-center");
    document.getElementById("submit-form").setAttribute("class","btn btn-danger btn-block");

    if(user=="" && email =="" && pass =="" && confirm ==""){
        result.innerHTML = "Enter Data";
        return false;
    }else if(user.length<5  || user.length>15){
        result.innerHTML = "Enter 5-15 character in Name";
        return false;

    }else if (email.indexOf("@",2) ==-1){
        result.innerHTML = "Enter Valid Email";
        return false;
    }else if (pass.length<8){
        result.innerHTML = "week Password";
        return false;
    }else if (pass != confirm){
        result.innerHTML = "Matched Password";
        return false; 
    }else{
        return true;
    }

}