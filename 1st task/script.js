function checkForm() {
    let name = document.getElementById("username").value;
    let email = document.getElementById("useremail").value;
    let msg = document.getElementById("usermsg").value;

    if (name == "") {
        alert("Name is required");
        return false;
    }

    if (email == "" || email.indexOf("@") == -1) {
        alert("Please enter valid email");
        return false;
    }

    if (msg == "") {
        alert("Message cannot be empty");
        return false;
    }

    alert("Form submitted successfully");
    return true;
}
