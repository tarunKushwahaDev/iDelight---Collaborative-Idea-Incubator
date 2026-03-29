import React from "react";
import "./ContactTab.css";
import ContactImg from "./assets/ContactImg.png";


const ContactTab: React.FC = () => (
  <div className="contact-tab">
    <h2>Contact Developer</h2>
    <div className="contact-profile">
      <img src={ContactImg} alt="Tarun Kushwaha" className="contact-photo" />


      <div>
        <div className="contact-name"><strong>Tarun Kushwaha</strong></div>
        <div className="contact-college">Madhav Institute of Technology and Science, Gwalior</div>
      </div>
    </div>
    <ul className="contact-list">
      <li>
        <strong>Phone:</strong> <a href="tel:+918819806319">+91-8819806319</a>
      </li>
      <li>
        <strong>Email:</strong> <a href="mailto:23ec10ta141@mitsgwl.ac.in">23ec10ta141@mitsgwl.ac.in</a>
      </li>
    </ul>
    <div className="contact-footer">
      <span>Feel free to reach out for any queries or collaboration!</span>
    </div>
  </div>
);

export default ContactTab;
