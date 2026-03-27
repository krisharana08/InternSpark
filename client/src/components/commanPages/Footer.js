import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import "../../css/Footer.css";
import phone from "../../images/phone_call.png"
import email from "../../images/email.png"
import linkedin from "../../images/linkedin.png"
import insta from "../../images/icons8-instagram-48.png"
import twitter from "../../images/icons8-twitter-50.png"
import facebook from "../../images/facebookicon.png"


function Footer() {
  return (
    <>
      <div
        className="container-fluid text-white"
        style={{ backgroundColor: "#033047", marginTop: "30px" }}
      >
        <div className="row">
          {/* Company Section */}
          <div className="col-12 col-md-3 mt-5 ml-5">
            <b>Company</b>
            <p className="mt-3">&gt; About Us</p>
            <p className="mt-2">&gt; Contact Us</p>
            <p className="mt-2">&gt; Feedback</p>
            <p className="mt-2">&gt; Privacy Policy</p>
            <p className="mt-2 mb-4">&gt; Terms & Conditions</p>
          </div>

          {/* Quick Links Section */}
          <div className="col-12 col-md-3 mt-5">
            <b>Quick Links</b>
            <p>
              <a href="/aboutus" id="a1">
                &gt; About Us
              </a>
            </p>
            <p className="mt-2">
              <a href="/contact" id="a1">
                &gt; Contact Us
              </a>
            </p>
            <p className="mt-2">
              <a href="/feedback" id="a1">
                &gt; Feedback
              </a>
            </p>
            <p className="mt-2">
              <a href="/privacy" id="a1">
                &gt; Privacy Policy
              </a>
            </p>
            <p className="mt-2">
              <a href="/terms" id="a1">
                &gt; Terms & Conditions
              </a>
            </p>
          </div>

          {/* Contact Section */}
          <div className="col-12 col-md-4 mt-5">
            <b>Contact</b>
            <p className="mt-3">
              <img
                src={phone}
                height="30"
                width="30"
                alt="Phone"
                className="mr-3"
              />{" "}
              +91 9856667303
            </p>
            <p className="mt-2">
              <img
                src={email}
                height="30"
                width="30"
                alt="Email"
                className="mr-3"
              />{" "}
              internspark@gmail.com
            </p>

            <div className="row">
              <div className="col-12 col-md-7">
                <img
                  src={linkedin}
                  height="40"
                  width="40"
                  alt="LinkedIn"
                  className="mt-2 ml-2"
                />
                <img
                  src={insta}
                  height="45"
                  width="45"
                  alt="Instagram"
                  className="mt-2 ml-4"
                />
                <img
                  src={twitter}
                  height="40"
                  width="40"
                  alt="Twitter"
                  className="mt-2 ml-4"
                />
                <img
                  src={facebook}
                  height="37"
                  width="37"
                  alt="Facebook"
                  className="mt-2 ml-4"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Text */}
      <div className="container-fluid mt-4 ml-4" style={{ color: "grey" }}>
        <p>&copy; 2026 InternSpark. All rights reserved.</p>
        Designed by <strong>Krisha Rana</strong> &{" "}
        <strong>Feni Chaudhari</strong>
      </div>
    </>
  )
}

export default Footer
