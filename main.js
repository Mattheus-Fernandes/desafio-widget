const balancesRandon = ["R$ 2.500,00", "R$ 3.200,00", "R$ 4.375,00"]
const moneyValue = document.querySelectorAll(".value")

const elementDOM = {
    btnVisibility: document.querySelector('[data-action="btnVisibility"]'),
    btnChange:  document.querySelector('[data-action="btnChange"]'),
    cardBalance: document.querySelector('[data-value="card-balance"]'),
    indicatorTextValue: document.querySelectorAll('[data-value="text-value"]')
}

const previousEntry = elementDOM.indicatorTextValue[0].textContent
const previousOut = elementDOM.indicatorTextValue[1].textContent

let currentBalance = elementDOM.cardBalance.textContent
let isHidden = false


elementDOM.btnVisibility.addEventListener("click", () => {

    if(!isHidden) {
        elementDOM.cardBalance.textContent = "R$ ••••••••••"
        elementDOM.indicatorTextValue.forEach(el => {
            el.textContent = "R$ ••••••••••"
        })
        elementDOM.btnVisibility.textContent = "visibility_off"
        isHidden = true

    } else {
        elementDOM.cardBalance.textContent = currentBalance
        elementDOM.indicatorTextValue[0].textContent = previousEntry
        elementDOM.indicatorTextValue[1].textContent = previousOut
        elementDOM.btnVisibility.textContent = "visibility"
        isHidden = false
    }
})

elementDOM.btnChange.addEventListener("click", () => {
    currentBalance = randomElement(balancesRandon)
    elementDOM.cardBalance.textContent = currentBalance
})


const randomElement = (array) => {

    const randonIndex = Math.floor(Math.random() * array.length)
    return array[randonIndex]

}