let topics = document.querySelector('ul')

topics.addEventListener('click', (evt)=>{
    console.dir(evt.target.textContent)
    evt.target.classList.toggle('strike')
})