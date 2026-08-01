const password = document.querySelector(".password p");
const randomPasswordBtton = document.getElementById("randomPasswordBtton");
const password_copyBtn = document.querySelector(".password_copyBtn");

const digitArray = ['0','1','2','3','4','5','6','7','8','9','A','B','C','D','E','F','#','@','!','$','%','*','a','b','c','d','e','f'];

randomPasswordBtton.addEventListener("click", generatePassword);

function generatePassword(){
    let randomPassword =[];
    for (let i = 0; i < 12; i++){
        const index = Math.floor(Math.random() * digitArray.length);
        randomPassword.push(digitArray[index]);
    }
    password.textContent = "";
    password.textContent = randomPassword.join("");
  
}

password_copyBtn.addEventListener("click", () => copyPassword(password.textContent));

function copyPassword(text){
    navigator.clipboard.writeText(text)
    .then(() => console.log("Copied:", text))
    .catch((err) => console.log(err.message));

    password_copyBtn.textContent = "Copied";

    setTimeout(() => {
        password_copyBtn.textContent = "Copy"
    }, 3000)
  


}


     
