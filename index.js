import { init_form } from './modules/new_comment'
import { api_get } from './modules/API'
import { renderLoginRegistration } from './modules/renderLoginRegistration'

api_get()
init_form()
renderLoginRegistration()
