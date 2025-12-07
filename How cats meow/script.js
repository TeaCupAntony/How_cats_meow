function playSound(id) {
    const audio = new Audio(`sounds/cat${id}.mp3`);
    audio.play();
}

function sendEmail() {
    window.open("https://t.me/learn_how_to_use_a_cart", "_blank");
}

