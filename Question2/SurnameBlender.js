document.getElementById("button").addEventListener("click", function () {
  const surnameInput = document.getElementById("surname").value;
  const output = document.getElementById("output");
  const selectedFont = document.getElementById("font").value;
  const posType = document.querySelector('input[name="pos"]:checked');
  const color = document.getElementById("textColor").value;
  const fontSize = document.getElementById("fontSize").value;
  const spacing = document.getElementById("spacing").value;

  // Error handling for empty surname input & position type
  if (!surnameInput) {
    alert("Please enter your input for surname");
    return;
  }

  if (!posType) {
    alert("Please select a position type");
    return;
  }

  const positionValue = posType.value;

  // Clears previous output
  output.innerHTML = "";

  // converts the string into an array for easy manipulation
  let chars = surnameInput.split("");

  // reverse option
  if (positionValue === "rev") {
    chars.reverse();
  }

  // loops through the characters
  chars.forEach(function (char, index) {
    const span = document.createElement("span");

    span.textContent = char;

    // styling for the span items
    span.style.position = "absolute";
    span.style.fontFamily = selectedFont;
    span.style.color = color;
    span.style.fontSize = fontSize + "px";
    span.style.letterSpacing = spacing + "px";

    let x = 0;
    let y = 0;

    // It calculates the position of each character based on the selected option
    if (positionValue === "seq" || positionValue === "rev") {
      // x = (index + 1) * 15;
      //y = (index + 1) * 15;
      x = (index + 1) * (15 + Number(spacing));
      y = (index + 1) * (15 + Number(spacing));
    } else if (positionValue === "rand") {
      x = Math.floor(Math.random() * 301);
      y = Math.floor(Math.random() * 101);
    }

    span.style.left = x + "px";
    span.style.top = y + "px";

    // displays the output
    output.appendChild(span);
  });
});
