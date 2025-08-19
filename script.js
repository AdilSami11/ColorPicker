const Colors = document.querySelectorAll(".colors");
const HeadingColor = document.querySelector("h1");
const ColorsBox = document.querySelector(".color-picker-wrapper");

//  create <h2> only once
// let ColorsName = document.createElement("h2");
// ColorsName.style.color = "#fff";
// ColorsBox.appendChild(ColorsName);

Colors.forEach((ColBox) => {
  ColBox.addEventListener("click", () => {
    let SelectColor = ColBox.getAttribute("data-color");
    document.body.style.backgroundColor = SelectColor;
    HeadingColor.style.color = "#fff";

    // ColorsName.innerHTML = `The Color You Clicked is: ${SelectColor}`;
  });
});
