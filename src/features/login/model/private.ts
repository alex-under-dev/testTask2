import { createForm } from "effector-forms";
import { attach, createStore } from "effector";
import { loginReqFx } from "@/dal/login";
import { requiredStringValidator } from "@/shared/lib/validators";




export const $errorResponseText=createStore('')

export const loginForm = createForm({
  fields:{
    username:{
      init:'emilys',
      rules: [requiredStringValidator]
    },
    password:{
      init:'emilyspass',
      rules: [requiredStringValidator]
    }
  },
  validateOn: ['change','submit']
})

export const loginFx=attach({
  effect: loginReqFx
})


