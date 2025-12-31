const email=document.getElementById("email");
const password=document.getElementById("password");
const login=document.getElementById("boutton");
let compteurpass=0;
let message=document.getElementById("emailerror");
let message1=document.getElementById("passerror");
console.log("bonjour le monde");
function remisemailzero(){
            message.textContent="";
}
function remisepasszero(){
            message1.textContent="";
}
function compteur(){
        compteurpass++;
        message1.textContent="";
}
function connexion(e){
    e.preventDefault();
    console.log("le compteur : ",compteurpass);
    if(!email.value){
       message.innerHTML="<h4 style='color:red; font-size:14px'>Champ vide</h4>";
    }
    if(!password.value){
        message1.innerHTML="<h4 style='color:red; font-size:14px'>Champ vide</h4>";
    }
    else if( password.value && compteurpass<9){
        message1.innerHTML="<h4 style='color:red; font-size:14px'>Caractère inférieure a 9</h4>";
        compteurpass=0;
    }
    if(email.value && password.value && compteurpass>=9){
        window.location.href="index.html";
    }
}
login.addEventListener("click",connexion);
password.addEventListener("input",compteur);
email.addEventListener('input',remisemailzero);

