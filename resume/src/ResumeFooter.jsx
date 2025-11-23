import React from "react";
import "./ResumeFooter.css";

function ResumeFooter() {
  return (
    <footer className="footer">
      <div className="footer-item">
        <h3>Phone</h3>
        <a href="tel:+917347537123">+91 73475 37123</a>
      </div>

      <div className="footer-item">
        <h3>Email</h3>
        <a href="mailto:sudhanshuthakurofficial@gmail.com">
          sudhanshuthakurofficial@gmail.com
        </a>
      </div>

      <div className="footer-item social">
        <h3>Follow me</h3>

        <div className="social-card">
          <a
            href="https://github.com/your-username"
            target="_blank"
            rel="noreferrer"
            className="Btn github"
          >
            <span className="BG" />
            <span className="svgContainer">
              <svg height="22" width="22" viewBox="0 0 24 24" fill="white">
  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8.8 1.9 1 1.1.2 2.3-.3 2.8-.8-.5-.6-.8-1.3-.8-2.2-3.1.7-4.8-1.1-4.8-1.1-.9-1-1.4-2.3-1.4-3.7 0-3.3 2.6-5.9 5.9-5.9s5.9 2.6 5.9 5.9c0 1.4-.5 2.7-1.4 3.7 0 .9-.3 1.6-.8 2.2.5.5 1.7 1 2.8.8 1.1-.2.9-.9 1.9-1 0 0 .6-1 1.7-1.1 0 0 1.1 0 .1.7 0 0-.7.3-1.2 1.5 0 0-.7 2.1-3.9 1.4v2.1c0 .3.2.7.8.6C20.2 21.4 23.5 17.1 23.5 12 23.5 5.65 18.35.5 12 .5z"/>
</svg>

            </span>
          </a>

          <a
            href="https://wa.me/917347537123"
            target="_blank"
            rel="noreferrer"
            className="Btn whatsapp"
          >
            <span className="BG" />
            <span className="svgContainer">
              <svg height="22" width="22" viewBox="0 0 448 512" fill="white">
  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27c122.3 0 224.1-99.6 224.1-222c0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4l-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2c0-101.7 82.8-184.5 184.6-184.5c49.3 0 95.6 19.2 130.4 54.1c34.8 34.9 56.2 81.2 56.1 130.5 c0 101.8-84.9 184.6-186.6 184.6z"/>
</svg>

            </span>
          </a>

          <a
            href="https://www.linkedin.com/in/your-profile"
            target="_blank"
            rel="noreferrer"
            className="Btn linkdin"
          >
            <span className="BG" />
            <span className="svgContainer">
              <svg height="22" width="22" viewBox="0 0 448 512" fill="white">
  <path d="M100.3 448H7.4V148.9h92.9zm-46.5-339c-29.7 0-53.8-24.1-53.8-53.8S24.1 1 53.8 1C83.5 1 107.6 25.1 107.6 54.8s-24.1 54.2-53.8 54.2zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2c-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3c94 0 111.3 61.9 111.3 142.3z"/>
</svg>

            </span>
          </a>

          <a
            href="https://twitter.com/your-username"
            target="_blank"
            rel="noreferrer"
            className="Btn twitter"
          >
            <span className="BG" />
            <span className="svgContainer">
              <svg height="22" width="22" viewBox="0 0 512 512" fill="white">
  <path d="M459.37 151.716c.325 4.548.325 9.097.325 13.645c0 138.721-105.583 298.558-298.558 298.558c-59.452 0-114.68-17.219-161.137-47.106c8.447.974 16.568 1.299 25.34 1.299c49.055 0 94.213-16.568 130.274-44.832 c-46.132-.975-84.792-31.188-98.112-72.772c6.498.974 12.995 1.624 20.817 1.624c9.421 0 18.843-1.299 27.614-3.573c-48.081-9.747-84.143-51.98-84.143-103.001 v-1.299c13.969 7.797 30.214 12.67 47.431 13.319c-28.264-18.843-46.781-51.005-46.781-87.391c0-20.492 5.497-39.41 15.219-55.769 c54.879 67.32 137.31 111.413 229.817 116.115c-1.624-8.122-2.599-16.893-2.599-25.664c0-61.351 49.783-111.138 111.138-111.138 c32.023 0 60.707 13.645 80.93 35.497c25.34-4.873 49.458-14.32 70.792-27.614c-8.122 25.664-25.664 47.431-48.406 61.351 c22.5-2.273 44.268-8.447 64.3-17.219c-14.827 22.5-33.5 42.833-55.082 58.897z"/>
</svg>

            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default ResumeFooter;
