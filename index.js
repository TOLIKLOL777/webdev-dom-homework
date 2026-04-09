import { init_form } from './modules/new_comment.js'
import { api_get } from './modules/API.js'
import { renderLoginRegistration } from './modules/renderLoginRegistration.js'

api_get()
init_form()
renderLoginRegistration()
