import { sample } from 'effector'

import {
  $accessToken,
  $isNeedSaveAccessTokenInLocalStorage,
  clearAccessToken,
  clearAccessTokenFx,
  loadAccessTokenFx,
  saveAccessTokenInLocalStorageFx,
  saveAccessTokenInSessionStorageFx,
  setAccessToken,
  setIsNeedSaveAccessTokenInLocalStorage,
} from './units'
import { AUTH_TOKEN } from './const'
import { loginReqFx } from '../login'


$accessToken
  .on(setAccessToken, (_, value) => value)
  .on(loadAccessTokenFx.doneData, (_, value) => value)
  .on(saveAccessTokenInLocalStorageFx, (_, token) => token)
  .on(saveAccessTokenInSessionStorageFx, (_, token) => token)
  .reset(clearAccessToken)


  $isNeedSaveAccessTokenInLocalStorage
  .on(setIsNeedSaveAccessTokenInLocalStorage,(_,p)=>p)


sample({
  clock: clearAccessToken,
  target: clearAccessTokenFx,
})

sample({
  clock: loginReqFx.doneData,
  source:($isNeedSaveAccessTokenInLocalStorage),
  filter:(isNeedSaveAccessTokenInLocalStorage)=> isNeedSaveAccessTokenInLocalStorage,
  fn:(_,{accessToken})=>accessToken,
  target: saveAccessTokenInLocalStorageFx
})

sample({
  clock: loginReqFx.doneData,
  source:($isNeedSaveAccessTokenInLocalStorage),
  filter:(isNeedSaveAccessTokenInLocalStorage)=> !isNeedSaveAccessTokenInLocalStorage,
  fn:(_,{accessToken})=>accessToken,
  target: saveAccessTokenInSessionStorageFx
})

loadAccessTokenFx.use(() => localStorage.getItem(AUTH_TOKEN) || sessionStorage.getItem(AUTH_TOKEN))
saveAccessTokenInLocalStorageFx.use((token) =>{ 
  localStorage.setItem(AUTH_TOKEN, token)
  sessionStorage.removeItem(AUTH_TOKEN)
})
saveAccessTokenInSessionStorageFx.use((token)=>{ 
  sessionStorage.setItem(AUTH_TOKEN, token)
  localStorage.removeItem(AUTH_TOKEN)
})
clearAccessTokenFx.use(() => {
  localStorage.removeItem(AUTH_TOKEN)
  sessionStorage.removeItem(AUTH_TOKEN)
})
