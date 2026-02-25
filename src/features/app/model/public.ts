import { createEvent, createStore } from "effector"
import { createGate } from "effector-react"

export const $isAppLoad = createStore<boolean>(false)
export const pushNavigate = createEvent<string>()
export const isTokenLoaded = createEvent()
export const AppGate = createGate()