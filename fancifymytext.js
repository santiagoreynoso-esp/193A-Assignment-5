"use strict";
function makeBigger() {
    const textArea = document.getElementById("textInput");
    textArea.style.fontSize = "23pt";
}

function changeStyle() {
    const textArea = document.getElementById("textInput");
    const facnyChoice = document.getElementById("fancy");

    if (facnyChoice.checked) {
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else {
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

function mooText() {
    const textArea = document.getElementById("textInput");
    const sentences = textArea.value.toUpperCase().split(".");

    for (let i = 0; i < sentences.length; i++) {
        const sentence = sentences[i].trim();

        if(sentence !== "") {
            const words = sentence.split(" ");
            words[words.length - 1] += "-Moo";
            sentences[i] = words.join(" ");
        }
    }
    textArea.value = sentences.join(". ").trim();
}