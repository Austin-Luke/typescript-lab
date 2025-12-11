let username: string = "Alice"
let age: number = 30
let isActive: boolean = true


let numbers: number[] = [1, 2, 3 ,4 , 5]

let user: { name: string; age: number; email: string } = {
    name: "Alice",
    age: 30,
    email: "alice@example.com"
}

function greet(name: string): string {
    return 'Hello Alice!'
}

greet('Alice')

interface User {
    id: number,
    name: string,
    email: string,
    isAdmin?: boolean
}

const me: User = {
    id: 1,
    name: 'Alice',
    email: 'alice@example.com'
}

const foo: string | number = 1

type Result = string | number

const bar: Result = 'Hi Alice'

type Direction = 'north' | 'south' | 'east' | 'west'

const currentPath: Direction = 'north'

type NamedCoordinate = [string, number, number]

const point: NamedCoordinate = ['Home', 10, 20]

// enum Role {
//     Admin = 'ADMIN',
//     User = 'USER',
//     Guest = 'GUEST'
// }

enum Role {
    Admin,
    User,
    Guest
}

const userRole: Role = Role.Admin

// const ages: number[] = [34, 45, 67]

const ages: Array<number> = [34, 45, 67]

const uniqueAges: Set<number> = new Set([1, 2, 3, 3, 3, 2])

console.log(uniqueAges)

// ------------------------------------------------------------

const prompt = require('prompt-sync')()

const user = prompt('Hello user! What is your name?: ')

console.log(`Your name is: ${user}`)


let startingTotal = prompt('Please enter your favorite number between 1 & 100: ')
    console.log(startingTotal)

let newTotal: Number = 0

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

