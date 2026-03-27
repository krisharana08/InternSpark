import React from "react";
import "../css/head.css";
import weblogo from "../images/web_logo.png"

function LogoHead() {
 return (
    <header className="admin-header">
      <div className="logo">
        <img src={weblogo} alt="InternSpark Logo" className="logo-img" />
      </div>
    </header>
  );
}

export default LogoHead
