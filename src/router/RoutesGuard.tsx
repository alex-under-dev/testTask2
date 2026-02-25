import React from 'react'
import { useUnit } from 'effector-react'


import {
  $isAppLoad,
  pushNavigate,
} from '@/features/app/model'
import { $accessToken } from '@/dal/auth'

import { RouterPath } from './types'
import { useNavigate } from 'react-router'

type Props = {
  children: React.ReactNode;
  isPrivate: boolean,
}


export const RoutesGuard: React.FC<Props> = ({ children, isPrivate }) => {
  const navigate = useNavigate()
  const token = useUnit($accessToken)

  React.useEffect(() => {
    const unwatchPush = pushNavigate.watch((url) => navigate(url))
    return () => {
      unwatchPush()
    }
  }, [])

  React.useEffect(() => {
    !token && isPrivate && navigate(RouterPath.login, { replace: true })
    token && !isPrivate && navigate(RouterPath.productList, { replace: true })
  }, [token])


  return (
    <>
      {children}
    </>
  )
}
