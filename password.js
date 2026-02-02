let copyBtn = document.getElementById("copyBtn");
let slider = document.getElementById("slider");
let generateBtn = document.getElementById("generateBtn");
let passwordOutput = document.getElementById("passwordOutput");
let lengthNum = document.getElementById("lengthNum");

slider.addEventListener("input", (event) => {
  lengthNum.innerHTML = slider.value;
});

const upper = "ABCDEFGHIJKLMNOPQRSTUVWXWYZ";
const lower = "abcdefghijklmnopqrstuvwxyz";
const symbols = '!@#$%^&*()_+=-|":?>,../~`';
const numbers = "0123456789";

function generatePassword() {
  let generatedPassword = "";
  let characterSet = "";

  let length = parseInt(slider.value);
  const includeUpper = document.getElementById("includeUpper").checked;
  const includeLower = document.getElementById("includeLower").checked;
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
    characterSet = symbols + numbers + lower + upper;
  }
  for (let index = 0; index < length; index++) {
    const randomIndex = Math.floor(Math.random() * characterSet.length);
    generatedPassword += characterSet[randomIndex];
  }
  passwordOutput.textContent = generatedPassword;
}

function copyPasword() {
  const passwordText = passwordOutput.textContent;
  if (navigator.clipboard && passwordText) {
    navigator.clipboard
      .writeText(passwordText)
      .then(() => {
        const icon = copyBtn.querySelector("i");
        const originalClassName = icon.className;
        icon.className = "fa-solid fa-check";

        setTimeout(() => {
          icon.className = originalClassName;
        }, 1500);
      })
      .catch((error) => {
        console.error("Copy Failed ", error);
        alert("FAiled to copy pasword, check the console for more info!");
      });
  }
}

copyBtn.addEventListener("click", copyPasword);
generateBtn.addEventListener("click", generatePassword);
generatePassword();
