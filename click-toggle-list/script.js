let topics = document.querySelector('ul')

topics.addEventListener('click', (evt)=>{
    evt.target.classList.toggle('strike')
})