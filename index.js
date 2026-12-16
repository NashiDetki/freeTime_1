const phrases = [
  "послать батю за хлебом",
  "научить кота летать",
  "выучить все галактики и все все планеты во вселенной",
  "научить собаку есть майонез",
  "научится С++ и всем остальным языкам до мелочей",
  "пойти погулять с другом на другую часть галактики",
];
const images = [
  "image/1.gif",
  "image/2.png",
  "image/3.png",
  "image/4.png",
  "image/5.png",
  "image/6.png",
];

const button = document.querySelector(".button");
const phase = document.querySelector(".phase");
const img = document.querySelector(".image");

function getRandomNumber() {
  return Math.floor(Math.random() * 6);
}

function buttonClick() {
  const randomNumber = getRandomNumber();
  img.src = images[randomNumber];
  phase.textContent = phrases[randomNumber];
}

button.addEventListener("click", buttonClick);
