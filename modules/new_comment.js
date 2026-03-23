import { api_post } from './API.js'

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

        const newcomment = {
            text: textEl.value.replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
            name: nameEl.value.replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
        }

        api_post(newcomment)

        nameEl.value = ''
        textEl.value = ''
    })

    nameEl.addEventListener('input', () => {
        nameEl.classList.remove('error')
    })

    textEl.addEventListener('input', () => {
        textEl.classList.remove('error')
    })
}
