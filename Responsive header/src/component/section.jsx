import { useState } from 'react'
import img from '../assets/coldrink.jpg'
import './index.scss'

const Section = () => {


    return (
        <>
            <div className="container">
               <div className="left">
                 <h1>Build Smarter Solutions</h1>
                <p>  lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate. Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
                <button>Learn More</button>
               </div>
               <div className="right">
                    <img src={img} alt="Cold Drink" />
               </div>
            </div>
        </>
    )
}

export default Section 