const typingArea = document.getElementById("typingArea");
const output = document.getElementById("output");

let capturedKeys = "";

typingArea.addEventListener("keydown", function(event) {

    if (event.key.length === 1) {
        capturedKeys += event.key;
    } else {
        capturedKeys += "[" + event.key + "]";
    }

    output.innerText = capturedKeys;

    console.log("Key Pressed:", event.key);

});