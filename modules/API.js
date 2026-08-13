import { updateComments } from './commentsData'
import { rendercomments } from './rendercomment'

let token = ''

export const updateToken = (newToken) => {
    token = newToken
}

export const api_get = () => {
    let loading_text = document.getElementById('loading')
    loading_text.textContent =
        'Пожалуйста подождите, комментарии загружаются...'
    loading_text.style.display = 'block'
    return fetch('https://wedev-api.sky.pro/api/v2/tolya-konstantinov/comments')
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
    fetch('https://wedev-api.sky.pro/api/v2/tolya-konstantinov/comments', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${token}`,
        },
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
            nameEl.value = name
            textEl.value = text
            nameEl.classList.add('error')
            if (textEl.value.length < 3) {
                textEl.classList.add('error')
            }
            if (nameEl.value.length < 3) {
                nameEl.classList.add('error')
            }
            alert(error.message)
        })
}

export function login({ login, password }) {
    const form = document.getElementById('form')
    const login_form = document.getElementById('login-form')
    const nameEl = document.getElementById('name')
    const textEl = document.getElementById('comment')
    return fetch('https://wedev-api.sky.pro/api/user/login', {
        method: 'POST',
        body: JSON.stringify({
            login,
            password,
        }),
    })
        .then((response) => {
            if (response.status === 201) {
                return response.json()
            } else {
                if (response.status === 400) {
                    console.log(response)
                    throw new Error(
                        `Ошибка ${response.status}: Неверный логин или пароль`,
                    )
                }

                throw new Error(`Что-то пошло не так`)
            }
        })
        .then((data) => {
            console.log(data)
            form.style.display = 'flex'
            login_form.style.display = 'none'
            textEl.value = ""
            nameEl.value = data.user.name
            updateToken(data.user.token)
        })
        .catch((error) => {
            alert(error.message)
        })
}

export function registration({ login, name, password }) {
    const form = document.getElementById('form')
    const login_form = document.getElementById('login-form')
    const nameEl = document.getElementById('name')
    const textEl = document.getElementById('comment')
    return fetch('https://wedev-api.sky.pro/api/user', {
        method: 'POST',
        body: JSON.stringify({
            login,
            name,
            password,
        }),
    })
        .then((response) => {
            if (response.status === 201) {
                return response.json()
            } else {
                if (response.status === 400) {
                    console.log(response)
                    throw new Error(
                        `Ошибка ${response.status}: Пользователь с таким логином уже существует`,
                    )
                }

                throw new Error(`Что-то пошло не так`)
            }
        })
        .then((data) => {
            console.log(data)
            form.style.display = 'flex'
            login_form.style.display = 'none'
            textEl.value = ""
            nameEl.value = data.user.name
            updateToken(data.user.token)
        })
        .catch((error) => {
            alert(error.message)
        })
}
