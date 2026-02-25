import axiosLib from 'axios'

import { clearAccessToken } from '../auth'
import {
  requestFx,
} from './units'
import { UNAUTHORIZED_STATUSES_CODE } from './const'


const BASE_URL = '/api'

const axios = axiosLib.create({
  baseURL: BASE_URL,
  withCredentials: true,
})

axios.interceptors.response.use(undefined, (error) => {
  if (error.response && UNAUTHORIZED_STATUSES_CODE.includes(error.response.status)) {
    clearAccessToken()
  }
  throw error
})


requestFx.use((params) => {
  const defaultHeaders = params.headers || {}
  const headers = {
    ...defaultHeaders,
  }

  if (params.accessToken) {
    headers.Authorization = `Bearer ${params.accessToken}`
  }

  return axios.request({
    headers,
    method: params.method,
    url: params.url,
    params: params.query,
    data: params.body,
    baseURL: params.baseUrl,
    responseType: params.responseType,
  })
})
