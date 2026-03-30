import { updateComments } from './commentsData.js'
import { rendercomments } from './rendercomment.js'

export const api_get = () => {
    let loading_text = document.getElementById('loading')
    loading_text.textContent =
        'Пожалуйста подождите, комментарии загружаются...'
    loading_text.style.display = 'block'
    return fetch('https://wedev-api.sky.pro/api/v1/tolya-konstantinov/comments')
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            loading_text.style.display = 'none'
            updateComments(data.comments)
            rendercomments()
        })
}

export function api_post(newComment) {
    let loading_text = document.getElementById('loading')
    const nameEl = document.getElementById('name')
    const textEl = document.getElementById('comment')
    const form = document.getElementById('form')
    let name = nameEl.value
    let text = textEl.value
    loading_text.textContent =
        'Ваш комментарий обрабатывается, пожалуйста подождите...'
    loading_text.style.display = 'block'
    form.style.display = 'none'
    fetch('https://wedev-api.sky.pro/api/v1/tolya-konstantinov/comments', {
        method: 'POST',
        body: JSON.stringify(newComment),
    })
        .then((response) => {
            if (response.status === 201) {
                return response.json()
            } else {
                if (response.status === 400) {
                    console.log(response)
                    throw new Error(
                        `Ошибка ${response.status}: Имя и комментарий должны быть не короче 3 символов`,
                    )
                }
                if (response.status === 500) {
                    console.log(response)
                    throw new Error(
                        `Ошибка ${response.status}: Сервер сломался, попробуй позже`,
                    )
                }

                throw new Error(`Что-то пошло не так`)
            }
        })
        .then(() => {
            return api_get()
        })
        .then(() => {
            form.style.display = 'flex'
            loading_text.style.display = 'none'
        })
        .catch((error) => {
            form.style.display = 'flex'
            loading_text.style.display = 'none'
            textEl.classList.add('error')
            nameEl.classList.add('error')
            nameEl.value = name
            textEl.value = text
            alert(error.message)
        })
}
