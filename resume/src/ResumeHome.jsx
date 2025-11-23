import "./ResumeHome.css";

function ResumeHome() {
  return (
    <div className="home-wrapper">

      {/* LEFT SIDE */}
      <div className="home-left">
        <div className="profile-wrapper">
          <div className="profile-card">
            <img src="" alt="Your" className="profile-img" />
            <h2 className="profile-name">Your Name</h2>
            <p className="profile-role">Software Developer</p>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="home-right">

        <div className="right-top">
          <p className="intro-text">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
            commodo turpis sed cursus placerat. Nulla sapien dapibus elit,
            sit amet fermentum dolor arcu vel odio. Curabitur volutpat
            blandit magna, nec varius massa dictum vel.
          </p>
        </div>

        <div className="right-bottom">

          <div className="small-card outer">
            <div className="dot"></div>
            <div className="card">
              <div className="ray"></div>
              <div className="text">Projects</div>
              <button className="view-btn">View</button>
            </div>
          </div>

          <div className="small-card outer">
            <div className="dot"></div>
            <div className="card">
              <div className="ray"></div>
              <div className="text">Resume</div>
              <button className="view-btn">Download</button>
            </div>
          </div>

          <div className="small-card outer">
            <div className="dot"></div>
            <div className="card">
              <div className="ray"></div>
              <div className="text">Contact</div>
              <button className="view-btn">Reach Me</button>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default ResumeHome;
