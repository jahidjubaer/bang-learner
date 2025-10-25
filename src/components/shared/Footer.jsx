import React from "react";
import { FaBookReader, FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-base-200">
      <footer className="footer sm:footer-horizontal  lg:w-10/12 w-11/12 mx-auto text-base-content py-10 lg:p-10">
        <aside>
          <FaBookReader size={40}></FaBookReader>
          <p className="text-xl font-bold">
            Bang Learner
            <br />
            <span className="text-sm font-normal">
              Providing best course since 2018
            </span>
          </p>
        </aside>
        <nav>
           <h6 className="footer-title">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>
        
        <nav>
          <h6 className="footer-title">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>
        </nav>
        <nav>
          <h6 className="footer-title">Social</h6>
          <a className="link link-hover flex items-center gap-1"> <FaFacebook></FaFacebook> Facebook</a>
          <a className="link link-hover flex items-center gap-1"> <FaTwitter></FaTwitter> Twitter </a>
          <a className="link link-hover flex items-center gap-1"> <FaInstagram></FaInstagram> Instagram</a>
          <a className="link link-hover flex items-center gap-1"> <FaLinkedin></FaLinkedin> Linkedin</a>
        </nav>
      </footer>
    </div>
  );
};

export default Footer;
