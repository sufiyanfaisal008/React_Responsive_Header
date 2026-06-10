import { useState } from 'react'
import './index.scss'

const Footer = () => {

    const navitems = [
        {
            label: "Home",
            link: '#'
        },
        {
         label: "Services", 
        link: '#' 
        },
        { label: "About", link: '#' },
        { label: "Contact", link: '#' },
        { label: "Download", link: '#' }
    ]

    return (
     <>
        <div className="footer">
            <div className="content">
                <h2>Footer Section</h2>
                <p>
                lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <b>&copy; 2024 My Company. All rights reserved.</b>
            </div>
            <div className="content2">
                <h2>Contact Us</h2>
                <p>Email: info@mycompany.com</p>
                <p>Phone: +1 (123) 456-7890</p>
                <p>Address: 123 Main Street, Anytown, USA</p>
            </div>
            <div className="content3">
                <h2>Quick Links</h2>
                <ul>
                    {navitems.map((item, index) => (
                        <li key={index}>
                            <a href={item.link}>{item.label}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
     </>   
    )
}

export default Footer 