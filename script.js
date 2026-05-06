let count = 0;

function moveButton() {
    let btn = document.getElementById("btn");

    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 50);

    btn.style.left = x + "px";
    btn.style.top = y + "px";
}

function catchMe() {
    count++;

    let text = document.getElementById("text");

    if (count < 3) {
        text.innerText = "还想点到我？😏";
        moveButton();
    } 
    else if (count < 6) {
        text.innerText = "有点执着欸😉";
        moveButton();
    } 
    else {
        text.innerText = "好吧，被你抓到了…";

        let ending = document.getElementById("ending");
        ending.style.display = "flex";

        setTimeout(() => {
            ending.style.opacity = "1";
        }, 50);
    }
}