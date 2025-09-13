// ========== DOM Elements ==========
const passwordValEl = document.getElementById('password');           // Element to display the password
const copyBtn = document.getElementById('copy-btn');                 // Button to copy the password
const passRangeInp = document.getElementById('password-length');     // Range input for password length
const passLengthEl = document.getElementById('length-value');        // Element to show selected length

const uppercaseBox = document.getElementById('uppercase');           // Uppercase letters checkbox
const lowercaseBox = document.getElementById('lowercase');           // Lowercase letters checkbox
const numbersBox   = document.getElementById('numbers');             // Numbers checkbox
const symbolsBox   = document.getElementById('symbols');             // Symbols checkbox

const generateBtn  = document.getElementById('generate-btn');        // Generate password button
const strengthSpan = document.getElementById('strength');            // Element to display strength text
const progressBar  = document.getElementById('progress-bar');        // Progress bar to show strength

// ========== Update length value when range is changed ==========
passRangeInp.addEventListener('input', function(){
    passLengthEl.textContent = this.value;
})

// ========== Copy password to clipboard ==========
copyBtn.addEventListener('click', e =>{

    window.navigator.clipboard.writeText(passwordValEl.textContent)
    .then( _ => {
        e.target.className = 'fas fa-check';
        e.target.style.color = "rgb(72, 187, 120)"

        setTimeout( () => {
            e.target.className = 'far fa-copy';
            e.target.style.color = '';
        },1000)

    })
    .catch(err => {
        console.error("Copy failed:", err);
    })

})

// ========== Generate password on page load ==========
window.addEventListener('DOMContentLoaded', generatePassword)

// ========== Generate password on button click ==========
generateBtn.addEventListener('click',generatePassword);

// ========== Main password generation function ==========
function generatePassword(){
    const uppercaseChecked = uppercaseBox.checked;
    const lowerChecked = lowercaseBox.checked;
    const numbersChecked = numbersBox.checked;
    const symbolsChecked = symbolsBox.checked;
    
    if(
        !uppercaseChecked   &&
        !lowerChecked       &&
        !numbersChecked     &&
        !symbolsChecked
    ){
        alert('You must check one box at least')
        return;
    }
    
    let length = passRangeInp.value;
    let password = createPassword(
        length,
        uppercaseChecked,
        lowerChecked,
        numbersChecked,
        symbolsChecked
    )

    passwordValEl.textContent = password;

    updatePasswordStrength(password)
}

// ========== Evaluate password strength ==========
function updatePasswordStrength(password){
    
    let score = Math.min(password.length * 2 ,40);

    if(/[a-z]/.test(password)) score +=15;
    if(/[A-Z]/.test(password)) score +=15;
    if(/\d/.test(password)) score +=15;
    if (/[!@#$%^&*()_+{}\[\]|:;<>,.?/~`\-=]/.test(password)) score += 15;


    progressBar.style.width = `${score}%`
    // div class="progress-bar weak" id="progress-bar">


    if(score<=40){
        progressBar.className = 'progress-bar weak';
        strengthSpan.textContent = 'Weak';
    }
    else if(score<=80){
        progressBar.className = 'progress-bar medium';
        strengthSpan.textContent = 'Medium';
    }
    else {
        progressBar.className = 'progress-bar strong';
        strengthSpan.textContent = 'Strong';
    }

}

// ========== Create random password based on options ==========
function createPassword(
    length,
    uppercaseChecked,lowerChecked,
    numbersChecked,symbolsChecked
){
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = '123456789'
    const symbols = '!@#$%^&*()_+{}[]|:;<>,.?/~`-=';

    let chars = '';
    let password = '';

    if(uppercaseChecked) chars += uppercase;
    if(lowerChecked) chars += lowercase;
    if(numbersChecked) chars += numbers;
    if(symbolsChecked) chars += symbols;

   for(let i=0; i< length; i++){
        password += chars[Math.floor(Math.random() * chars.length)]; 
   }

   return password;
}