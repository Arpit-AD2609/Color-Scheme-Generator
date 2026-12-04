
const genarateBtn=document.getElementById('generate-btn')

const colorBoxes = document.querySelectorAll('.color-box')
const hexCodes = document.querySelectorAll('.hex-code')



genarateBtn.addEventListener('click', () => {
    const inputColor= document.getElementById('seed-color').value.slice(1)
    const inputMode=document.getElementById('color-mode').value

    fetch(`https://www.thecolorapi.com/scheme?hex=${inputColor}&mode=${inputMode}&count=6`)
    .then(res => res.json())
    .then(data => {
        for(let i=1; i<6;i++){
                document.getElementById(`color-${i}`).style.backgroundColor = data.colors[i-1].hex.value

    document.getElementById(`colhex-${i}`).innerText = data.colors[i-1].hex.value
    }
    })


})

for (let i = 1; i < 6; i++) {

    document.getElementById(`colhex-${i}`).addEventListener('click', () => {

        navigator.clipboard.writeText(document.getElementById(`colhex-${i}`).innerText)

    })
}



