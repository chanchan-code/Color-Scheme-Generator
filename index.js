const selectedColor = document.getElementById('color-selection')
const schemeSelected = document.getElementById('category-scheme')
const getSchemeColorBtn = document.getElementById('color-scheme-btn')


getSchemeColorBtn.addEventListener('click', () => {
    getColorScheme()
})

function getColorScheme() {

    const hexCode = selectedColor.value.slice(1)
    const schemeColor = schemeSelected.value


    fetch(`https://www.thecolorapi.com/scheme?hex=${hexCode}&mode=${schemeColor}&count=5`)
        .then(res => res.json())
        .then(data => {
            renderHtmlColor(data.colors)
        }) 
}


function renderHtmlColor(colors) {
  const container = document.getElementById("color-scheme-section");
  container.innerHTML = "";

    colors.forEach(color => {
    const hex = color.hex.value;

    const wrapper = document.createElement("div");
    wrapper.className = "background-color";

    const colorBox = document.createElement("div");
    colorBox.className = "color-box";
    colorBox.style.backgroundColor = hex;

    const text = document.createElement("p");
    text.textContent = hex;

    colorBox.addEventListener("click", () => {
      navigator.clipboard.writeText(hex);
      alert("copied!")
    });

    wrapper.appendChild(colorBox);
    wrapper.appendChild(text);
    container.appendChild(wrapper);

    console.log(hex);
  });
}

