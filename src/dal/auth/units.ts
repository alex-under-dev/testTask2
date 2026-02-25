import { createEffect, createEvent, createStore } from "effector"


export const $accessToken = createStore<string | null>(null)


export const $isNeedSaveAccessTokenInLocalStorage = createStore(false)



export const setIsNeedSaveAccessTokenInLocalStorage = createEvent<boolean>()
export const saveAccessTokenFx = createEvent()
export const setAccessToken = createEvent<string | null>()
export const clearAccessToken = createEvent<void>()

export const loadAccessTokenFx = createEffect<void, string | null, Error>()
export const saveAccessTokenInLocalStorageFx = createEffect<string, void, Error>()
export const saveAccessTokenInSessionStorageFx = createEffect<string, void, Error>()
export const clearAccessTokenFx = createEffect<void, void, Error>()

