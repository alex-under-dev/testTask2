import { useGate, useUnit } from 'effector-react'
import { AppRouter } from './router/AppRouter'
import '@/init'
import { $isAppLoad, AppGate } from './features/app/model'
import { Spin } from 'antd'
import { GlobalStyle } from './shared/ui/global.styled'

export const App = () => {
  useGate(AppGate)
  const appLoaded = useUnit($isAppLoad)

  if (!appLoaded) {
    return <Spin />
  }
  return (
    <>
      <GlobalStyle />
      <AppRouter />
    </>
  )
}
