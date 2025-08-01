let text = document.querySelector(".txr")
let stop = document.querySelector(".stop")
let cont = document.querySelector(".cont")
let input = document.querySelector(".text")
let add = document.querySelector(".add")

stop.onclick = () => {
    text.style.animationPlayState = 'paused'

}

cont.onclick = () => {
    text.style.animationPlayState = 'running'
}

add.onclick = () => {
    text.innerText = input.value
}