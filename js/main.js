function getValid() {
    var user = document.getElementById("User").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class", "alert alert-danger text-center");

    if (user =="" && email == "" && pass == "" && confirm == ""){
        result.innerHTML = "Enter Data";
        return false;
    }else if (user.length<5 || user.length>15 ){
        result.innerHTML = "User Name must be between 5 and 15 characters.";
        return false;
    }else if (email == ""){
        result.innerHTML = "Email is required.";
        return false;
    }else if (pass == ""){
        result.innerHTML = "Password is required.";
        return false;
    }else if (confirm == ""){
        result.innerHTML = "Confirm Password is required.";
        return false;
    }else if (email.indexOf("@",2) ==-1){
        result.innerHTML = "Email must contain @ character.";
        return false;
    }else if (pass.length < 8 || pass.length > 20) {
        result.innerHTML = "Password must be between 8 and 20 characters.";
        return false;
    }else if (confirm !== pass) {
        result.innerHTML = "Passwords do not match.";
        return false;
    }else {
        return true;
    }
}