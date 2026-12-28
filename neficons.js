//nef
let path = "https://icons.nefarkitti.dev/assets/"
if (["localhost", "127.0.0.1"].includes(window.location.hostname)) {
    path = "/assets/"
    console.warn("nfi - running test dir")
}

// https://bobbyhadz.com/blog/detect-when-element-is-added-or-removed-from-dom-using-javascript
const startObserving = (domNode) => {
    const observer = new MutationObserver(mutations => {
        mutations.forEach(function (mutation) {


            const elementAdded = Array.from(mutation.addedNodes).some(
                element => {
                    if (element.classList && element.classList.contains("nfi")) {

                        nfiSetupI(element)

                    }
                },
            );
        });
    });

    observer.observe(document.body, {
        childList: true,
        attributes: true,
        characterData: true,
        subtree: true,
    });

    return observer;
};

const nfiStyle = document.createElement("style")
nfiStyle.innerHTML = `
i.nfi {
    display: inline-block;
    vertical-align: center;
}
`
document.head.appendChild(nfiStyle)

function nfiSetupI(element) {

    let getClassList = element.classList
    let getComputedFontSize = parseInt(window.getComputedStyle(element).fontSize)

    getClassList.forEach(classItem => {

        let setupPath = `${path}${classItem}.png`

        if (classItem == "nfi") return;

        element.style.width = `${getComputedFontSize}px`
        element.style.height = `${getComputedFontSize}px`
        element.style.backgroundImage = `url('${setupPath}')`
        element.title = classItem

    })

}

function nfiUpdateAll() {

    const elements = document.querySelectorAll("i.nfi")

    elements.forEach(element => {

        let getClassList = element.classList
        let getComputedFontSize = parseInt(window.getComputedStyle(element).fontSize)

        getClassList.forEach(classItem => {

            if (classItem == "nfi") return;

            nfiSetupI(element, getComputedFontSize, classItem)

        })

    })

}

window.addEventListener("load", (e) => {

    nfiUpdateAll()

    startObserving()

})

