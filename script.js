let visits = localStorage.getItem("visits");

if (!visits) {
    visits = 0;
}


visits = Number(visits) + 1;

localStorage.setItem("visits", visits);


document.getElementById("counter").textContent = `Вы посетили эту страницу ${visits} раз(а)`;