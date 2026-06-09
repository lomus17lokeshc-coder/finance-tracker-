import { auth } from "./firebase-config.js";

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

window.registerUser = async () => {

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    try{
        await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Registration Successful");
    }
    catch(error){
        alert(error.message);
    }
};

window.loginUser = async () => {

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    try{
        await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        alert("Login Successful");

        window.location.href = "index.html";
    }
    catch(error){
        alert(error.message);
    }
};