import React from 'react'
import "./Bkash.css"
import bkash_logo from "../../Assets/bkash_logo.png"
import cart from "../../Assets/cart.png"



const Bkash = () => {
  return (
    <div className="bkash-container">
      <div className="bkash-card">

        <div className="bkash-header">
          <img src={bkash_logo} alt="" />
        </div>

        <div className="bkash-shop">
          <div className="shop-left">
            <img src={cart} alt="" />
            <div className='h4-p'>
              <h4>UI Shop</h4>
              <p>Invoice Number: 182131235</p>
            </div>
          </div>
          <h3>1000 BDT</h3>
        </div>

        <div className="bkash-body">
          <p>Your bKash Account Number</p>
          <input type="text" placeholder="e.g 01XXXXXXXXX" />
          <small>Confirm and Process, <span>terms & conditions</span></small>
        </div>

        <div className="bkash-footer">
          <button className="cancel">Cancel</button>
          <button className="confirm">Confirm</button>
        </div>
              <br />
          <span style={{ color: "#E1146D" }}>16247</span>
        <p className="bkash-copy">© 2025 bKash, All Rights Reserved</p>

      </div>
    </div>
  )
}

export default Bkash