const prompt = require("prompt-sync")()//to get inputs from users
const name = prompt("What is your name? ")
console.log("Hello", name ,"Welcome to Q & A!")
const playGame = prompt("Should we start the game? ")
if (playGame.toLowerCase() === "yes" || playGame.toLowerCase() === "y") {
    const leftOrRight = prompt("You're stuck at a maze garden, which way do you wanna go? Left, Right or Straight? ")
    if (leftOrRight.toLowerCase() === "left" || leftOrRight.toLowerCase() === "l") {
        console.log("Welcome to the rose garden!")
    } else if (leftOrRight.toLowerCase() === "right") {
        const walkOrRide = prompt("You see a white horse, do you wanna get on it or walk? ")
        if (walkOrRide.toLowerCase() === "yes" || walkOrRide.toLowerCase() === "get on it") {
            console.log("It takes you to the treasure")
        } else if (walkOrRide.toLowerCase() === "no" || walkOrRide.toLowerCase() === "walk") {
            console.log("You continue to walk...")
        }
    } else if (leftOrRight.toLowerCase() === "straight") {
        console.log("You meet another junction")
        const rightOrLeft = prompt("Which way do you wanna go now? Left or Right? ")
        if (rightOrLeft.toLowerCase() === "right") {
            console.log("You get to fruits section of the garden, enjoy your fruit feast!")
        } else if (rightOrLeft.toLowerCase() === "left") {
            console.log("There's a river")
        } else if (rightOrLeft.toLowerCase() === "straight") {
            console.log("Only Left and Right available")
        }
    }
} else if (playGame.toLowerCase() === "no" || playGame.toLowerCase() === "n") {
    console.log("Okay...")
} else {
    console.log("Invalid input...")
}