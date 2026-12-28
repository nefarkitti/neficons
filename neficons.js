//nef

const nfiStyle = document.createElement("style")
nfiStyle.innerHTML = `
i.nfi {
    display: inline-block;
    vertical-align: center;
}
`
document.head.appendChild(nfiStyle)

window.addEventListener("load", (e) => {

    const elements = document.querySelectorAll("i.nfi")

    elements.forEach(element => {

        let getClassList = element.classList
        let getComputedFontSize = parseInt(window.getComputedStyle(element).fontSize)

        getClassList.forEach(classItem => {

            if (classItem == "nfi") return;

            let setupPath = `/library/${classItem}.png`

            element.style.width = `${getComputedFontSize}px`
            element.style.height = `${getComputedFontSize}px`
            element.style.backgroundImage = `url('${setupPath}')`
            element.title = classItem

        })

    })

})

