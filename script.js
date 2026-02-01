const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

let yesSize = 1.2; // Initial font size in rem
let noSize = 1.2; // Initial font size in rem
let yesPaddingX = 2.5; // Initial padding X in rem
let yesPaddingY = 1; // Initial padding Y in rem

const messages = [
    "No",
    "Sei sicura?",
    "Davvero sicura?",
    "Pensaci bene!",
    "Ultima occasione!",
    "Dici sul serio?",
    "Potresti pentirtene!",
    "Ripensaci!",
    "Sei assolutamente sicura?",
    "Potrebbe essere un errore!",
    "Abbi un cuore!",
    "Non essere così fredda!",
    "Cambiato idea?",
    "Non vuoi riconsiderare?",
    "È la tua risposta definitiva?",
    "Mi stai spezzando il cuore ;(",
];

let messageIndex = 0;

noBtn.addEventListener('click', () => {
    // Increase Yes button size
    yesSize *= 1.2;
    yesPaddingX *= 1.1;
    yesPaddingY *= 1.1;

    yesBtn.style.fontSize = `${yesSize}rem`;
    yesBtn.style.padding = `${yesPaddingY}rem ${yesPaddingX}rem`;

    // Decrease No button size (optional, or just keeps moving/changing text)
    // For this requirements: "il tasto 'no' diventerà più piccolo"
    noSize *= 0.9;
    noBtn.style.fontSize = `${noSize}rem`;

    // Change No button text
    messageIndex = (messageIndex + 1) % messages.length;
    noBtn.innerText = messages[messageIndex];

    // Prevent No button from disappearing completely too fast, but let it get small
    if (noSize < 0.5) {
        noBtn.style.display = 'none'; // Eventually hide it if it gets too small
    }
});

yesBtn.addEventListener('click', () => {
    window.location.href = "success.html";
});
