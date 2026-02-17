import { listcomments } from './commentsData.js'
import { rendercomments } from './rendercomment.js'

export function init_form() {
    const buttonEl = document.getElementById('button')
    const nameEl = document.getElementById('name')
    const textEl = document.getElementById('comment')
    buttonEl.addEventListener('click', () => {
        if (textEl.value === '' && nameEl.value === '') {
            textEl.classList.add('error')
            nameEl.classList.add('error')
            return
        }

        if (nameEl.value === '') {
            nameEl.classList.add('error')
            return
        }

        if (textEl.value === '') {
            textEl.classList.add('error')
            return
        }

        let date = new Date()
        let day = date.getDate()
        let month = date.getMonth() + 1
        let hours = date.getHours()
        let minutes = date.getMinutes()

        if (String(day).length === 1) {
            day = '0' + String(day)
        }
        if (String(month).length === 1) {
            month = '0' + String(month)
        }
        if (String(hours).lenght === 1) {
            hours = '0' + String(hours)
        }
        if (String(minutes).lenght === 1) {
            minutes = '0' + String(hours)
        }

        let commentdate = `${day}.${month}.${date.getFullYear() - 2000} ${hours}:${minutes}`

        const commentLi = document.createElement('li')

        const newcomment = {
            name: nameEl.value.replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
            date: commentdate,
            text: textEl.value.replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
            likes: 0,
            isliked: false,
        }

        listcomments.push(newcomment)
        rendercomments()

        nameEl.value = ''
        textEl.value = ''
    })

    nameEl.addEventListener('input', () => {
        nameEl.classList.remove('error')
        console.log('input')
    })

    textEl.addEventListener('input', () => {
        textEl.classList.remove('error')
        console.log('input')
    })
}
