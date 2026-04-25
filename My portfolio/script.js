let hidden = document.querySelectorAll('.desc,.skillList, .softList')
function revealOnScroll() {
    hidden.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 150) {
            element.classList.add('show');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

const button = document.querySelector('.button')
const links = document.querySelectorAll('.list a,.lastLinks a')
function modeChng() {
    const body = document.querySelector('.body')
    const root = document.documentElement
    const color1 = getComputedStyle(root).getPropertyValue('--main-color').trim()
    const color2 = getComputedStyle(root).getPropertyValue('--sec-color').trim()
    if (button.innerHTML == '🌑') {
        body.style.color = color2
        body.style.backgroundColor = color1
        button.innerHTML = '🌞'
    }
    else {
        body.style.color = color1
        body.style.backgroundColor = color2
        button.innerHTML = '🌑'

    }
    links.forEach((e) => {
        e.style.color = 'white'
    })
}

button.addEventListener('click', modeChng);
console.log(button)
