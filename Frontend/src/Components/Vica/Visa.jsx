import React from "react";
import "./Visa.css";
import card_sim from '../../Assets/card_sim.jpg'

const Visa = () => {
  return (
    <div className="card-container">
      <div className="visa-card">
        <div className="card-top">
          <div className="chip"><img src={card_sim} alt="" /></div>
          <h2 className="visa">VISA</h2>
        </div>

        <div className="card-number">
          4567 7899 1234 2345
        </div>

        <div className="card-bottom">
          <div className="label">
            <p className="">Card Holder name</p>
            <h4>Sagor Kar</h4>
          </div>
          <div className="label">
            <p className="">Expiry Date</p>
            <h4>02/30</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visa;