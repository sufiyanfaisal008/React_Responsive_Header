import { useState } from 'react'
import './index.scss'

const Header = () => {


    const navitems = [
        {
            label: "Home",
            link: '#'
        },

        { label: "Services", link: '#' },
        { label: "About", link: '#' },
        { label: "Contact", link: '#' },
        { label: "Download", link: '#' }
    ]

    return (
        <div className="header">
            <div className="logo">
                <h1>Logo</h1>
            </div>
            <div className="nav">
                <ul>
                    {navitems.map((item, index) => {
                        return (
                            <li key={index}>
                                <a href={item.link}>{item.label}</a>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    )
}

export default Header 