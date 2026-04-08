import { init_form } from './modules/new_comment.js'
import { api_get } from './modules/API.js'
import { renderLogin } from './modules/renderLogin.js'

api_get()
init_form()
renderLogin()
