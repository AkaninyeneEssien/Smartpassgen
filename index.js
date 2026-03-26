const characters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "X", "Y", "Z", 
"a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
"0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "~", "`", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "-", "+", "=", "{", "[", "}", "]", ",", ".", "|", ":", ";", "<", ">", "?", "/"]

let passwordOneEl = document.getElementById("password-one-el")
let passwordTwoEl = document.getElementById("password-two-el")
let generatePwdBtn = document.getElementById("generate-password-el")
let inputEl = document.getElementById("input-el")

let errorMessage = document.getElementById("error-message")
let copyGuide = document.getElementById("copy-guide-el")
let copyTooltipOneEl = document.getElementById("copy-tooltip-one-el")
let copyTooltipTwoEl = document.getElementById("copy-tooltip-two-el")

let darkmode = localStorage.getItem('darkmode')
let modeSwitch = document.querySelector(".mode-btn")

let enableDarkmode = ()=>{
    document.body.classList.add("darkmode")
    localStorage.setItem('darkmode', 'active')
}

let disableDarkmode = ()=>{
    document.body.classList.remove("darkmode")
    localStorage.setItem('darkmode', null)
}

if (darkmode === 'active')  enableDarkmode()

modeSwitch.addEventListener('click', ()=>{
    darkmode = localStorage.getItem('darkmode')
    if (darkmode !== 'active'){
        enableDarkmode()
    } else {
        disableDarkmode()
    }
})

// Get and use input number of characters
let passwordLength = inputEl.value

let randomChar = () => {
    let randomIndexes = Math.floor( Math.random() * characters.length)
    return characters[randomIndexes]
}

// Generate Password
generatePwdBtn.addEventListener('click', () => {

    if (inputEl.value === ""){
        passwordLength = 12;
    } else {
        passwordLength = inputEl.value;
    }

    let passwordText1 = ""
    let passwordText2 = ""
    for (let i = 0; i < passwordLength; i++){

        passwordText1 += randomChar()
        passwordText2 += randomChar()
    }

    if ( passwordLength < 8){
        errorMessage.classList.toggle("hide")     
        copyGuide.classList.add("hide")

        passwordLength -= passwordLength
        passwordOneEl.textContent = ""
        passwordTwoEl.textContent = ""
    } else {
        passwordOneEl.textContent = passwordText1
        passwordTwoEl.textContent = passwordText2

        errorMessage.classList.add("hide")       
        copyGuide.classList.remove("hide")
    }
      
})

passwordOneEl.addEventListener("click", ()=>{
    navigator.clipboard.writeText(passwordOneEl.textContent)
    copyTooltipOneEl.classList.toggle("show2")  
})

passwordOneEl.addEventListener("mouseout", () => {
    copyTooltipOneEl.classList.remove("show2")   
})

passwordTwoEl.addEventListener('click', () => {
    navigator.clipboard.writeText(passwordTwoEl.textContent)
    copyTooltipTwoEl.classList.toggle("show2")  
})

passwordTwoEl.addEventListener("mouseout", () => {
    copyTooltipTwoEl.classList.remove("show2")  
})


