// criamos vaiaveis para armazenar o valor que digitarmos no formulario 
let email= document.querySelector("#exampleInputEmail1")
let senha= document.querySelector("#exampleInputPassword1")
let login = document.querySelector("#login")
// banco de dados fake

let emailbanco = "fulanodetal@gmail.com"
let senhabanco = "pedro1234"
login.addEventListener("click",(e)=>{
    e.preventDefault();
    if(email.value === emailbanco && senha.value ===senhabanco)
    {
        alert("acesso permitido")

    }else{
        console.log(email.value,senha.value)
        alert("acesso negado")
    }
})