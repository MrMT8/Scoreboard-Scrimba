function logAnswer(answer, points) {
    console.log(`The answer is ${answer} of course! If you got that right, give yourself ${points} points`)
}

setTimeout(logAnswer, 3000, "Lima", 10)

console.log("What is the capital of Peru?")