let colorScheme = []

const selectedColor = document.getElementById('color-selection')
const schemeSelected = document.getElementById('category-scheme')
const getSchemeColorBtn = document.getElementById('color-scheme-btn')


getSchemeColorBtn.addEventListener('click', () => {
    getColorScheme()
    console.log(schemeSelected.value)
})

function getColorScheme() {


    fetch(`https://www.thecolorapi.com/scheme?hex=1f1f1f&mode=${schemeSelected}&count=5`)
        .then(res => res.json())
        .then(data => {
            console.log(data)
        })

}