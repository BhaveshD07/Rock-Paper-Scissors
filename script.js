let userscore = 0
let compscore = 0

const choice = document.querySelectorAll(".imgcont")
const msgpapra = document.querySelector("#msgpara")
const yourscore = document.querySelector("#yourscore")
const oppscore = document.querySelector("#compscore")
const gencompchoice = () => {
    options = ["rock", "paper", "scissors"]
    randint = Math.floor(Math.random() * 3)
    return options[randint]

}
const gamedraw = () => {
    console.log("the game was draw")
    msgpapra.innerText = "The Game was Drawn"
    msgpapra.style.backgroundColor = "#d19fff"

}
const gamewin = () => {
    if (userwin) {
        console.log("you won")
        msgpapra.innerText = "You Won"
        msgpapra.style.backgroundColor = "#55ae55"
        userscore++
        yourscore.innerText = userscore
    }
    else {
        console.log("you lose")
        msgpapra.innerText = "You Lose"
        msgpapra.style.backgroundColor = "#db3b3b"
        compscore++
        oppscore.innerText = compscore
    }
}
const playgame = (userchoice) => {
    console.log("user choice", userchoice)
    const compchoice = gencompchoice()
    console.log("comp choice", compchoice)

    if (userchoice === compchoice) {
        gamedraw();
    }
    else {
        userwin = true
        if (userchoice === "rock") {
            userwin = compchoice === "paper" ? false : true
        }
        else if (userchoice === "paper") {
            userwin = compchoice === "scissors" ? false : true
        } else {
            userwin = compchoice === "rock" ? false : true
        }
        gamewin(userwin)
    }


}
choice.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id")
        playgame(userchoice)


    })
})

