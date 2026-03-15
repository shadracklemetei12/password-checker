let password = document.getElementById("password")

let strength = document.getElementById("strength")

let text = document.getElementById("strength-text")

let togglePassword = document.getElementById("togglePassword")

let lengthRule = document.getElementById("length")

let upperRule = document.getElementById("uppercase")

let lowerRule = document.getElementById("lowercase")

let numberRule = document.getElementById("number")

let specialRule = document.getElementById("special")

password.addEventListener("input", function(){

let value = password.value

let score = 0

if(value.length >=8){

lengthRule.classList.add("valid")

score++

}else{

lengthRule.classList.remove("valid")

}

if(/[A-Z]/.test(value)){

upperRule.classList.add("valid")

score++

}else{

upperRule.classList.remove("valid")

}

if(/[a-z]/.test(value)){

lowerRule.classList.add("valid")

score++

}else{

lowerRule.classList.remove("valid")

}

if(/[0-9]/.test(value)){

numberRule.classList.add("valid")

score++

}else{

numberRule.classList.remove("valid")

}

if(/[^A-Za-z0-9]/.test(value)){

specialRule.classList.add("valid")

score++

}else{

specialRule.classList.remove("valid")

}

if(score <=2){

strength.style.width="30%"

strength.style.background="red"

text.innerText="Weak Password"

}

else if(score <=4){

strength.style.width="70%"

strength.style.background="orange"

text.innerText="Medium Password"

}

else{

strength.style.width="100%"

strength.style.background="green"

text.innerText="Strong Password"

}

})

togglePassword.addEventListener("click", function(){

if(password.type === "password"){

password.type = "text"

togglePassword.textContent="🙈"

}

else{

password.type = "password"

togglePassword.textContent="👁"

}

})