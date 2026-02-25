import { attachWrapper } from "@42px/effector-extra";
import { Method, requestFx } from "./request";
import { LoginResponse } from "./types";
import { AxiosError } from "axios";


type LoginRequest = {
  username: string,
  password: string,
}

type ErrorResponse = {
  message?: string 
}

export const loginReqFx = attachWrapper({
  effect: requestFx, 
  mapParams: (body: LoginRequest) => ({
    url: '/auth/login',
    method: Method.post,
    body,
  }),
  mapResult: ({ result }): LoginResponse => result.data,
  mapError: ({  error }: { 
    error: AxiosError<unknown>
  }): ErrorResponse => {
    const data = error.response?.data
    const message = data && typeof data === 'object' && 'message' in data 
      ? String(data.message) 
      : undefined
    
    return { message }
  },
})
