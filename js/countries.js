'use strict'

window.addEventListener('load', () => {
    let xhr = new XMLHttpRequest()

    const countriesDiv = document.createElement('div')
    countriesDiv.classList.add('countries')
    document.body.append(countriesDiv)

    let h2 = document.createElement('h2')
    h2.innerText = 'Countries'
    countriesDiv.append(h2)

    let ul = document.createElement('ul')
    ul.setAttribute('class', 'countries-list')
    countriesDiv.append(ul)

    let countries
    xhr.onload = () => {
        countries = JSON.parse(xhr.response)
        countries.forEach(c => {
            console.log(c.name.common);

            let a = document.createElement('a')
            let li = document.createElement('li')

            a.setAttribute('target', '_blank')
            a.href = `../country.html?name=${c.name.common}`
            a.innerText = c.name.common
            li.append(a)
            ul.append(li)
        })
    }

    xhr.open('get', 'https://restcountries.com/v3.1/all?fields=name, flags')
    xhr.send()
})


