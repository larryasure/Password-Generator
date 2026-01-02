let copyBtn = document.getElementById("copyBtn");
let slider = document.getElementById("slider");
let  generateBtn = document.getElementById("generateBtn");
let passwordOutput = document.getElementById("passwordOutput");
let lengthNum = document.getElementById("lengthNum");


slider.addEventListener('input', event =>{
  lengthNum.innerHTML = slider.value
})

const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXWYZ';
const lower = 'abcdefghijklmnopqrstuvwxyz';
const symbols = '!@#$%^&*()_+=-|":?>,../~`';
const numbers= '0123456789'


function generatePassword() {
  let generatedPassword = ''
  let characterSet = '';

  let length = parseInt(slider.value)
 const includeUpper= document.getElementById("includeUpper").checked;
 const includeLower= document.getElementById("includeLower").checked;
 const includeNumber = document.getElementById("includeNumbers").checked;
 const includeSymbol = document.getElementById("includeSymbols").checked;

  if (includeLower) {
    characterSet += lower;
  }
  if (includeUpper) {
    characterSet += upper;
  }
  if (includeNumber) {
    characterSet += numbers;
  }
  if (includeSymbol) {
    characterSet += symbols;
  }
  if (characterSet.length === 0) {
    characterSet = symbols + numbers + lower + upper
  }
  for (let index = 0; index < length; index++) {
    const randomIndex = Math.floor(Math.random() * characterSet.length);
     generatedPassword += characterSet[randomIndex];
  }
  passwordOutput.textContent = generatedPassword;

}
  
generateBtn.addEventListener('click', generatePassword)

// generatePassword()




// // 3. Copy Function with Visual Feedback
// function copyPassword() {
//     const passwordText = passwordOutput.textContent;

//     // Check if the browser supports the Clipboard API AND if there is a password to copy
//     if (navigator.clipboard && passwordText) {
//         navigator.clipboard.writeText(passwordText)
//             .then(() => {
//                 // SUCCESS: Change icon to checkmark
//                 const icon = copyBtn.querySelector('i');
//                 const originalIconClass = icon.className;
                
//                 icon.className = 'fa-solid fa-check';
                
//                 // Revert icon after 0.8 seconds
//                 setTimeout(() => {
//                     icon.className = originalIconClass; 
//                 }, 800); 
//             })
//             .catch(err => {
//                 console.error('Copy failed:', err);
//                 // Simple feedback if it fails
//                 alert('Copy failed! Check console for details.'); 
//             });
//     }
// }

// // Attach event listeners and run initial generation
// generateBtn.addEventListener('click', generatePassword);
// copyBtn.addEventListener('click', copyPassword);

// // Generate an initial password when the page loads
// // This ensures the display isn't empty on load.
// generatePassword();