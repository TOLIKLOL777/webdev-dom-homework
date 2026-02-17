import { listcomments } from './commentsData.js'
import { InitAnswerCommment, InitLikeButton } from './init_comments.js'

export const rendercomments = () => {
    const commentsEl = document.getElementById('comments')
    const commentsHtml = listcomments
        .map((comment, index) => {
            return `<li class="comment" data-number="${index}">
    <div class="comment-header">
    <div>${comment.name}</div>
    <div>${comment.date}</div>
    </div>
    <div class="comment-body">
    <div class="comment-text">
        ${comment.text}
    </div>
    </div>
    <div class="comment-footer">
    <div class="likes">
        <span class="likes-counter">${comment.likes}</span>
        <button class="like-button ${comment.isliked ? '-active-like' : ''}" data-index="${index}"></button>
    </div>
    </div>
</li>`
        })
        .join('')

    commentsEl.innerHTML = commentsHtml
    InitLikeButton()
    InitAnswerCommment()
}
