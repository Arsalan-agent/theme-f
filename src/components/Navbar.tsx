import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="flex gap-1 p-1 bg-green-500 max-w-mt border-3  rounded-xl " style={{ backgroundImage: "url('/111.jpg')" }}>
      <Link href="/" className="hover:border-2 hover:border-white p-2 rounded-md transition-all">Home</Link>
      <Link href="/about" className="hover:border-2 hover:border-white p-2 rounded-md transition-all">about</Link>
      <Link href="/product" className="hover:border-2 hover:border-white p-2 rounded-md transition-all">product</Link>
      <Link href="/contact" className="hover:border-2 hover:border-white p-2 rounded-md transition-all">contact</Link>      
    </nav>
  )
}

export default Navbar