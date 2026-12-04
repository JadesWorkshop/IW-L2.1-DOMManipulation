console.log("script running");

const totalSpan = document.querySelector("#total-span");
const appleButton = document.querySelector("#apple");
const shoppingCart = document.querySelector("#shopping-cart")
const bananaButton = document.querySelector("#banana")
const mangoButton = document.querySelector("#mango")
const clearButton = document.querySelector("#clear")
console.log(appleButton);
console.log(bananaButton);
console.log(mangoButton);
console.log(clearButton);

let money = 0
const total = () => {
  totalSpan.innerHTML = (money /100).toFixed(2)
};
const addApple = () => {
  shoppingCart.innerHTML += `<p>apple</p>`
  money += 75
  console.log (money)
  total ()
};
appleButton.addEventListener("click", addApple);

const addBanana = () => {
  shoppingCart.innerHTML += `<p>banana</p>`
   money += 30
  total ()
};
bananaButton.addEventListener("click", addBanana);

const addMango = () => {
  shoppingCart.innerHTML += `<p>mango</p>`
  money += 125
  total ()
};
mangoButton.addEventListener("click", addMango);

const clear = () => {
  shoppingCart.innerHTML = ``
 totalSpan.innerHTML = 0
  money = 0
};
clearButton.addEventListener("click", clear);