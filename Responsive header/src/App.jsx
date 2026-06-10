import { useState } from 'react'
import './App.scss'
import Header from './component/header'
import Footer from './component/footer'
import Section from './component/section'

import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";

function App() {
  const responsiveMenu = [
    { label: "Home", link: '#' },
    { label: "Services", link: '#' },
    { label: "About", link: '#' },
    { label: "Contact", link: '#' },
    { label: "Download", link: '#' }
  ]

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div className="header">
        <div className="logo">
          <h1>Logo</h1>
        </div>
        <div className="nav">
          <div className="menu-toggle">
            {menuOpen ? (
              <ImCross className="menu-icon cross-icon" onClick={() => setMenuOpen(false)} />
            ) : (
              <GiHamburgerMenu className="menu-icon burger-icon" onClick={() => setMenuOpen(true)} />
            )}
          </div>
          <ul className={menuOpen ? "nav-menu active" : "nav-menu"}>
            {responsiveMenu.map((item, index) => {
              return (
                <li key={index}>
                  <a href={item.link} onClick={() => setMenuOpen(false)}>{item.label}</a>
                </li>
              )
            })}
          </ul> 
        </div>
      </div>
      <Section />
      <Footer />
    </>
  )
}

export default App