let submit = document.getElementById('submit')
let ok = document.getElementById('ok')
let popup = document.getElementById('main')

console.log(popup)
submit.addEventListener('click',()=>{
    popup.classList.add('popupShow')
})

ok.addEventListener('click',()=>{
    popup.classList.remove('popupShow')
})