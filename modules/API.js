import { updateComments } from './commentsData.js'
import { rendercomments } from './rendercomment.js'

export const api_get = () => {
    fetch('https://wedev-api.sky.pro/api/v1/tolya-konstantinov/comments')
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            updateComments(data.comments)
            rendercomments()
        })
}

export function api_post(newComment) {
    fetch('https://wedev-api.sky.pro/api/v1/tolya-konstantinov/comments', {
        method: 'POST',
        body: JSON.stringify(newComment),
    })
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            api_get()
        })
}
