import React from 'react'
import { Link } from 'react-router-dom'
import "./Home.css";
import bkash from '../../Assets/bkash.jpg'
import nagad from '../../Assets/nagad.webp'
import vica from '../../Assets/vica.jpg'

const Home = () => {
  return (
    <div className='home'>
      <div className="home-flex">
        <img src={bkash} alt="" />
        <Link to="/bkash">
          <h2>Bkash Template</h2>
        </Link>
      </div>

      <div className="home-flex">
        <img src={nagad} alt="" />
        <Link to="/nagad">
          <h2>Nagad Template</h2>
        </Link>
      </div>

      <div className="home-flex2">
        <img src={vica} alt="" />
        <Link to="/vica">
          <h2>Vica Template</h2>
        </Link>
      </div>
    </div>
  )
}

export default Home