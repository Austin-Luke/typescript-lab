const prompt = require('prompt-sync')()

const user = prompt('Hello user! What is your name?: ')

console.log(`Your name is: ${user}`)


let startingTotal = prompt('Please enter your favorite number between 1 & 100: ')
    console.log(startingTotal)

let newTotal = 0

const menu = () => {
    prompt('Please choose (1) for addition or (2) for subtraction: ')
    math()
}

const add = () => {
    newTotal = prompt('Type any number to add it to your total: ')
    startingTotal = newTotal + startingTotal
    menu()
}

const subtract = () => {
    newTotal = prompt('Type any number to subtract it from your total: ')
    startingTotal = startingTotal - newTotal
    menu()
}

const math = () => {
    if (menu === 1) {
        add()
    } else if (menu === 2) {
        subtract()
    } else {
        console.log(`Invalid option. Please select from the menu again.`)
        menu()
    }
}

if (startingTotal <= 0 ?? startingTotal >= 100) {
    console.log(`You've reached your goal, ${user}. Nicely done!`)
} else {
    menu()
}

