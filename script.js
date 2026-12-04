console.log("script running");

const appleButton = document.querySelector("#apple");
const shoppingCart = document.querySelector("#shopping-cart")
const bananaButton = document.querySelector("#banana")
const mangoButton = document.querySelector("#mango")
console.log(appleButton);
console.log(bananaButton);
console.log(mangoButton);


const addApple = () => {
  shoppingCart.innerHTML += `<p>apple</p>`
};
appleButton.addEventListener("click", addApple);

const addBanana = () => {
  shoppingCart.innerHTML += `<p>banana</p>`
};
bananaButton.addEventListener("click", addBanana);

const addMango = () => {
  shoppingCart.innerHTML += `<p>mango</p>`
};
mangoButton.addEventListener("click", addMango);

