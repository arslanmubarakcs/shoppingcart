import { useState } from 'react'
import './App.css'  // CSS yahan add karo
import ItemCard from './components/ItemCard'
import Cart from './components/Cart'

function App() {
  return (
    <>
      {/* CSS class use karo */}
      <div className="product-grid">
        <ItemCard name={"MACBook"} price={700} />
        <ItemCard name={"mobile"} price={1000} />
        <ItemCard name={"book"} price={1299} />
        <ItemCard name={"pen"} price={1800} />
      </div>
      <Cart/>
    </>
  )
}

export default App