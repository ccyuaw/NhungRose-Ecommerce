import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { CartProvider } from './context/CartContext.jsx' // THÊM DÒNG NÀY

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BỌC APP BÊN TRONG CART PROVIDER */}
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>,
)