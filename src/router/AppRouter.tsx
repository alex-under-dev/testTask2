import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { RouterPath } from './types'
import { RoutesGuard } from './RoutesGuard'
import React from 'react'
import { LoginPage, ProductListPage } from '@/pages'

const routes = [
  {
    path: RouterPath.productList,
    component: ProductListPage,
    isPrivate: true
  },
  {
    path: RouterPath.login,
    component: LoginPage,
    isPrivate: false
  },
]

export const AppRouter = () => (
  <Router>
    <Routes>
      {routes.map(({path,component,isPrivate}) => {
        return (
            <Route
            key={path}
            path={path}
            element={  <RoutesGuard isPrivate={isPrivate}>
              {React.createElement(component)}
            </RoutesGuard>}
            >
            </Route>
        )
      })}
    </Routes>
  </Router>
)
