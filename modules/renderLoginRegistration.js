import { login, registration } from './API.js'

export const renderLoginRegistration = () => {
    const login_text = document.getElementById('login')
    const form = document.getElementById('form')
    const login_form = document.getElementById('login-form')

    form.style.display = 'none'
    login_form.style.display = 'none'

    login_text.innerHTML = `<div class="login-text">Чтобы добавить комментарий, авторизуйтесь</div>
    <button class="transition-btn" id="transition-btn">Авторизоваться</button>`

    const tran_btn = document.getElementById('transition-btn')
    tran_btn.addEventListener('click', () => {
        login_text.innerHTML = ''
        login_form.style.display = 'block'
        login_form.innerHTML = `<p class="login-form__text">
                    Введите свои данные для авторизации
                </p>
                <div>
                    <input
                        type="text"
                        class="login-form__name"
                        placeholder="Логин"
                        id="form-login"
                    />
                    <input
                        type="text"
                        class="login-form__password"
                        placeholder="Пароль"
                        id="form-password"
                    />
                </div>
                <div>
                    <button class="login-form__button" id="login-button">Войти</button>
                    <button class="login-form__button_reg" id="reg-button">Зарегистрироваться</button>
                </div>
                `

        const login_button = document.getElementById('login-button')
        const regform_button = document.getElementById('reg-button')
        let loginEl = document.getElementById('form-login')
        let passwordEl = document.getElementById('form-password')

        login_button.addEventListener('click', () => {
            login({
                login: loginEl.value,
                password: passwordEl.value,
            }).then((responseData) => {
                console.log(responseData)
            })
        })

        regform_button.addEventListener('click', () => {
            login_form.innerHTML = `<p class="login-form__text">
                            Введите свои данные для регистрации
                        </p>
                        <div>
                            <input
                                type="text"
                                class="login-form__login"
                                placeholder="Логин"
                                id="form-login"
                            />
                            <input
                                type="text"
                                class="login-form__name"
                                placeholder="Имя"
                                id="form-name"
                            />
                            <input
                                type="text"
                                class="login-form__password"
                                placeholder="Пароль"
                                id="form-password"
                            />
                        </div>
                        <button class="login-form__button" id="registration-button">
                            Зарегистрироваться
                        </button>`

            const registration_button = document.getElementById(
                'registration-button',
            )
            const nameEl = document.getElementById('form-name')
            loginEl = document.getElementById('form-login')
            passwordEl = document.getElementById('form-password')

            registration_button.addEventListener('click', () => {
                registration({
                    login: loginEl.value,
                    name: nameEl.value,
                    password: passwordEl.value,
                }).then((responseData) => {
                    console.log(responseData)
                })
            })
        })
    })
}
