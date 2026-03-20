const seats = document.querySelectorAll(".row .seat:not(occupied)");
const movie = document.querySelector(".movie").value;
let count = document.querySelector(".count");
let price = document.querySelector(".price");

let total = 0;
alert(typeof movie);
seats.forEach((seat) =>
  seat.addEventListener("click", function updateState(e) {
    e.target.classList.toggle("selected");
    const selseat = document.querySelectorAll(".row .seat.selected");
    const selectedSeat = selseat.length;
    count.innerHTML = selectedSeat;
    total = selectedSeat * Number(movie);
    price.innerHTML = total;
  }),
);
