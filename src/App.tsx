import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout'
import Home from '@/pages/home'

const Catalog = lazy(() => import('@/pages/catalog'))
const ProductPage = lazy(() => import('@/pages/product'))
const Quote = lazy(() => import('@/pages/quote'))
const NotFound = lazy(() => import('@/pages/not-found'))

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Catalog />} />
          <Route path="products/:slug" element={<ProductPage />} />
          <Route path="quote" element={<Quote />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
