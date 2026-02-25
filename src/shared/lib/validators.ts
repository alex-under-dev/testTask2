import {Rule} from 'effector-forms'

export const requiredStringValidator: Rule<string> = {
  name: 'required',
  validator: (val) => ({
    isValid: val.trim().length > 0,
    errorText: 'Заполните поле',
  }),
}