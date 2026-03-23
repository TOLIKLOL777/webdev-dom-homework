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
    loading_text.textContent =
        'Ваш комментарий обрабатывается, пожалуйста подождите...'
    loading_text.style.display = 'block'
    fetch('https://wedev-api.sky.pro/api/v1/tolya-konstantinov/comments', {
        method: 'POST',
        body: JSON.stringify(newComment),
    })
        .then(() => {
            return api_get()
        })
        .then(() => {
            loading_text.style.display = 'none'
        })
}
