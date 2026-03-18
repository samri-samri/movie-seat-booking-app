const seats = document.querySelectorAll(".row .seat:not(occupied)");
const movie=document.querySelectorAll(".movie").value;
const count=document.querySelector('.count');
const price=document.querySelector('.price');
const total=movie*count;


function updateState(e){
e.target.classList.toggle('selected');
}


seats.forEach(seat=>seat.addEventListener('click',updateState)
);

