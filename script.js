
const menu = document.getElementById('menu')

const open = function (e) {
  e.preventDefault()
  const target = e.target.closest('.hambuger')
  target.classList.toggle('open')
  menu.classList.toggle('hidden')
}

const hambuger = document.querySelector('.hambuger')
hambuger.addEventListener('click', open)