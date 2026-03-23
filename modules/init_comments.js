import { listcomments } from './commentsData.js'
import { rendercomments } from './rendercomment.js'

function delay(interval = 300) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve()
        }, interval)
    })
}

export const InitAnswerCommment = () => {
    const nameEl = document.getElementById('name')
    const textEl = document.getElementById('comment')
    const commentElements = document.querySelectorAll('li')

    for (const commmentEl of commentElements) {
        commmentEl.addEventListener('click', () => {
            const name = listcomments[commmentEl.dataset.number].author.name
            const text = listcomments[commmentEl.dataset.number].text
            nameEl.value = 'Ответ на комментарий: ' + name
            textEl.value = '> ' + text
        })
    }
}

export const InitLikeButton = () => {
    const likes = document.querySelectorAll('.like-button')

    for (const like of likes) {
        like.addEventListener('click', (event) => {
            like.classList.add('-loading-like')
            delay(2000)
                .then(() => {
                    const index = like.dataset.index
                    if (listcomments[index].isliked) {
                        listcomments[index].likes--
                    } else {
                        listcomments[index].likes++
                    }
                    listcomments[index].isliked = listcomments[index].isliked
                        ? false
                        : true
                    like.classList.remove('-loading-like')
                })
                .then(() => {
                    rendercomments()
                })
            event.stopPropagation()
        })
    }
}
