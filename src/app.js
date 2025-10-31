import "bootstrap";
import "./style.css";
import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

const randomPalo = () => Math.floor(Math.random() * 4);
const randomCartas = () => Math.floor(Math.random() * 13) + 1;

function cartasNro() {
  let cartas = randomCartas();
  if (cartas == 1) cartas = "A";
  if (cartas == 11) cartas = "J";
  if (cartas == 12) cartas = "Q";
  if (cartas == 13) cartas = "K";
  if (cartas >= 2 && cartas <= 10) {
    cartas = cartas;
  }
  return cartas;
}

function palos() {
  let palo = randomPalo();
  if (palo == 0) palo = "♦";
  if (palo == 1) palo = "♥";
  if (palo == 2) palo = "♠";
  if (palo == 3) palo = "♣";
  return palo;
}

function colorCarta(palo) {
  let color;
  if (palo == "♦" ||palo =="♥") {
    return "red";
  } else {
   return "black";
  }}

function generadorDeCarta(){
  const paloCard = palos();
  const cartaNumero = cartasNro();
  const colorPalo= colorCarta(paloCard);
  //top carta
  const cartaTop=document.getElementById("cartaTop");
  cartaTop.style.fontSize="3em";
  cartaTop.style.color = colorPalo;
  cartaTop.textContent = paloCard;

  //top numero
  const cartaCenter=document.getElementById("cartaCenter");
  cartaCenter.style.fontSize= "3em";
  cartaCenter.style.color = colorPalo;
  cartaCenter.textContent = cartaNumero;

//bottom carta
  const cartaBottom=document.getElementById("cartaBottom");
  cartaBottom.style.fontSize= "3em";
  cartaBottom.style.color = colorPalo;
  cartaBottom.textContent = paloCard;
  cartaBottom.style.transform = "rotate(180deg)";
}

window.onload=function (){
 generadorDeCarta(palos,cartasNro,);
}

window.nuevaCarta=function nuevaCarta(){
document.getElementById("cartaTop").textContent = "";
document.getElementById("cartaCenter").textContent = "";
document.getElementById("cartaBottom").textContent = "";
generadorDeCarta();
}




