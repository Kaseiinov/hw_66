'use strict'

window.addEventListener('load', () => {
    // Task-1

    const container = document.getElementById('container')
    const input = document.getElementById('add-item-btn')

    let div = document.createElement('div')
    div.id = 'box'
    div.hidden = true

    let notification = document.createElement('p')
    notification.innerText = 'Notification'

    let button = document.createElement('button')
    button.classList.add('button')
    button.innerText = 'close'

    div.append(notification, button)

    let timeOutId

    input.addEventListener('click', () => {
        clearTimeout(timeOutId)
        container.append(div)
        div.hidden = false

        timeOutId = setTimeout(() => {
            div.hidden = true
        }, 5000)

        button.addEventListener('click', () => {
            clearTimeout(timeOutId)
            div.hidden = true
        })
    })




})
