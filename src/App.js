import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";

/* assets import */
import GridBG from "./grid-bg";
import logo from './assets/portfolio-navbar-logo.png';
import heroImage from './assets/piuriem-home.png';
import portfolioTitleF from './SVG/PORTFOLIO-filled.svg';
import portfolioTitleN from './SVG/PORTFOLIO-narrow.svg';
import logoInsta from './SVG/instagram.svg';
import logoX from './SVG/X.svg';
import logoTumblr from './SVG/tumblr.svg';
import logoLinkedIn from './SVG/tumblr.svg';

import firstSlide from './assets/Piri_final.png';
import firstSlideModal from './assets/deer heizou cover.png';
import secondSlide from './assets/Travelogue Case Study.png';
import thirdSlide from './assets/7-21-25 Cocoon Of Destruction.jpg';

import './App.css';



function App() {

    const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thank you for contacting me!");
    event.target.reset();
  };

  const [isActive, setIsActive] = useState(false);

  const [showModal, setShowModal] = useState(null); // stores modal number

  const handleShow = (modalNum) => setShowModal(modalNum);
  const handleClose = () => setShowModal(null);

  const [index, setIndex] = useState(0);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };
  
  return (
    <>
      <GridBG />
      <canvas id="gridCanvas"></canvas>

      {/* navigation bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
        <div className="container-limit d-flex align-items-center justify-content-between">
          <a className="navbar-brand logo-indent" href="#">
            <img id="Logo" src={logo} alt="Logo" />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon open-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link" href="#about-me">About Me</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#works">Works</a>
              </li>
              <li className="nav-item">
                <a className="nav-link btn btn-pink text-white ml-lg-5" href="#contact-me">Get in touch!</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="site-container">

        {/* Home Section */}
        <section id="home" className="home-section-wrapper">
          <div className="home-flex-wrapper">
            {/* img content */}
            <div className="hero-content-container">
              <div className="hero-image-wrapper">
                <img src= {heroImage} alt="Portfolio" />
              </div>
            </div>

            {/* Decorative Bars */}
            <div className="bar-wrapper">
              <div className="bar-wrapper-bar-top">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 721 75" preserveAspectRatio="none">
                  <path d="M0 0H720.5V75H116.852C116.852 75 106 75 79.5 75C70.5 60.5 60 48 46.5 35C33 22 0 0 0 0Z" fill="#2B1815" />
                </svg>
                <div className="bar-content">
                  <p className="bar-top-text">DIGITAL ARTIST ‎ ‎ ‎ ✦ ✦ ✦ </p>
                </div>
              </div>

              <div className="bar-wrapper-bar-bottom">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 750 64" preserveAspectRatio="none">
                  <path d="M74.5 0.000315479C172 7.82789e-05 750 0.000125999 750 0.000125999V64.0002C750 64.0002 45.5001 64.0003 0.5 64.0003C28 52.5 32.5 46 43.0001 36.0001C53.5001 26.0002 61 17 74.5 0.000315479Z" fill="#2B1815" />
                </svg>
                <p className="bar-bottom-text">LINKS</p>
                <hr className="custom-line" />
                <div className="bar-wrapper-bar-icons">
                  <a href="https://www.tumblr.com/piuriem" target="_blank" rel="noreferrer" className="icon-link icon-tumblr" aria-label="Tumblr">
                    <img src={logoTumblr} alt="Tumblr" />
                  </a>
                  <a href="https://x.com/d_piuriem" target="_blank" rel="noreferrer" className="icon-link icon-x" aria-label="X (Twitter)">
                    <img src={logoX} alt="X" />
                  </a>
                  <a href="https://www.instagram.com/piuriem/" target="_blank" rel="noreferrer" className="icon-link icon-insta" aria-label="Instagram">
                    <img src={logoInsta} alt="Instagram" />
                  </a>
                  <a href="https://ph.linkedin.com/in/jeanne-paul-lynne-pinca-524628215" target="_blank" rel="noreferrer" className="icon-link icon-linkedin" aria-label="LinkedIn">
                    <img src={logoLinkedIn} alt="LinkedIn" />
                  </a>
                </div>
              </div>
            </div>

            {/* Portfolio Title */}
            <div className="portfolio-title-wrapper">
              <div className="portfolio-title-text-3">
                <img src= {portfolioTitleF} className="portfolio-title-3" alt="Portfolio Filled" />
              </div>
              <div className="portfolio-title-text-2">
                <img src={portfolioTitleN} className="portfolio-title-2" alt="Portfolio Narrow" />
              </div>
              <div className="portfolio-title-text-1">
                <img src={portfolioTitleN} className="portfolio-title-1" alt="Portfolio Narrow" />
              </div>
            </div>
          </div>
          <p className="hero-text-wrapper">
            Passionate in bridging technology and art bringing ideas to life through both creative design and functional development. always eager to grow, and face challenges with curiosity and enthusiasm.
          </p>
        </section>

        {/* About Me Section */}
        <section id="about-me" className="aboutme-main-wrapper">
          <div className="aboutme-column-container">
            <div className="row">
              <div className="intro-box">
                <p className="about-me">ABOUT ME</p>
                <p className="hello-im">Hello I'm Jeanne!</p>
                <p className="intro-text-1">
                  I am a self-taught Digital Artist based in the Philippines, I am currently a college student at De La Salle Lipa pursuing a degree in Computer Science.
                </p>
                <p className="intro-text-2">
                  I find joy in crafting visuals that connect with people, whether subtly or deeply. And with technology as part of my toolset, I can push those ideas even further, bringing concepts to life through animation, interactivity, or code, and turning imagination into experiences you can see, feel, and even explore.
                </p>
                <div className="skills-tag-container">
                  <span className="skill-tag pink">Photoshop</span>
                  <span className="skill-tag pink">Clip Studio Paint</span>
                  <span className="skill-tag pink">Procreate</span>
                  <span className="skill-tag pink">Blender</span>
                  <span className="skill-tag pink">Figma</span>
                  <span className="skill-tag light">HTML</span>
                  <span className="skill-tag light">CSS</span>
                  <span className="skill-tag light">Python</span>
                  <span className="skill-tag light">JavaScript</span>
                  <span className="skill-tag light">C++</span>
                  <div className="skills-placeholder-box"></div>
                </div>
              </div>

              {/* Right Column */}
              <div className="col">
                {/* Education */}
                <div className="aboutme-right-section-1">
                  <div className="aboutme-right-section-1-header">
                    <p className="education">Education</p>
                    <div className="section1-line"></div>
                  </div>
                  <div className="right-section-1-item">
                    <div className="date-line">
                      <p className="date-1">✦ 2019 - 2021</p>
                    </div>
                    <p className="De-La-Salle-Lipa-1">De La Salle Lipa</p>
                    <p className="desc-1">Senior High School Graduate | With High Honors</p>
                  </div>
                  <div className="right-section-1-item">
                    <div className="date-line">
                      <p className="date-1">✦ 2023 - Present</p>
                    </div>
                    <p className="De-La-Salle-Lipa-1">De La Salle Lipa</p>
                    <p className="desc-1">BS Computer Science Undergraduate</p>
                  </div>
                </div>

                {/* Extracurriculars */}
                <div className="aboutme-right-section-2">
                  <div className="aboutme-right-section-1-header">
                    <p className="education">Extracurriculars</p>
                    <div className="section1-line"></div>
                  </div>
                  <div className="right-section-1-item">
                    <div className="date-line">
                      <p className="date-1">✦ 2019 - 2021</p>
                    </div>
                    <p className="De-La-Salle-Lipa-1">Crescit Group of Publications</p>
                    <p className="desc-1"><strong>Art Director</strong></p>
                    <p className="desc-1">
                      collaborated with other team representatives to bring the vision of an artfolio (PANORAMA : Shakti) to life
                    </p>
                  </div>
                  <div className="right-section-1-item">
                    <div className="date-line">
                      <p className="date-1">✦ 2023 - 2024</p>
                    </div>
                    <p className="De-La-Salle-Lipa-1">LAVOXA Group of Publications</p>
                    <p className="desc-1"><strong>Art Director</strong></p>
                    <p className="desc-1">
                      responsible for overseeing the visuals of the printed publication for freshmen (2024 DLSL Froshie Guide).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

          {/* Works Section */}
        <section 
          id="works" 
          className={isActive ? "active" :"works-main-wrapper"}>
          <div className="works-header-container">
            <p className="works-header-text">Works</p>
          </div>

          <Carousel interval={null}>
            <Carousel.Item>
              <img
                className="d-block w-100 img-1"
                src={firstSlide}
                alt="Zine Project"
                loading="lazy"
              />
              <Carousel.Caption className="carousel-caption-overlay">
                <div className="caption-text">
                  <h5 
                  className="caption-heading"
                  onClick={() => setIsActive(!isActive)}
                  > Zine Project
                  </h5>
                  <p className="carousel-caption-text">
                    Final Illustration in a collaborative zine project
                  </p>
                </div>
                <Button
                  variant="outline-light"
                  size="sm"
                  onClick={() => handleShow(1)}
                >
                  More Details
                </Button>
              </Carousel.Caption>
            </Carousel.Item>

            {/* Slide 2 */}
            <Carousel.Item>
              <img
                className="d-block w-100 img-2"
                src={secondSlide}
                alt="Travelogue"
                loading="lazy"
              />
              <Carousel.Caption className="carousel-caption-overlay">
                <div className="caption-text">
                  <h5 
                  className="caption-heading"
                  onClick={() => setIsActive(!isActive)}
                  > Travelogue
                  </h5>
                  <p className="carousel-caption-text">
                    Collaborative work on Travelogue UI design
                  </p>
                </div>
                <Button
                  variant="outline-light"
                  size="sm"
                  onClick={() => handleShow(2)}
                >
                  More Details
                </Button>
              </Carousel.Caption>
            </Carousel.Item>

            {/* Slide 3 */}
            <Carousel.Item>
              <img
                className="d-block w-100 img-3"
                src={thirdSlide}
                alt="Print Illustration"
                loading="lazy"
              />
              <Carousel.Caption className="carousel-caption-overlay">
                <div className="caption-text">
                  <h5 
                  className="caption-heading"
                  onClick={() => setIsActive(!isActive)}
                  >Print Illustration
                  </h5>
                  <p className="carousel-caption-text">
                    Recent print of HoYoverse's Honkai Star Rail Phainon
                  </p>
                </div>
                <Button
                  variant="outline-light"
                  size="sm"
                  onClick={() => handleShow(3)}
                >
                  More Details
                </Button>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>

          {/* Modal 1 */}
          <Modal show={showModal === 1} onHide={handleClose} centered>
            <Modal.Header closeButton>
              <Modal.Title>Zine Project</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p>
                Deer Diary is a for-profit collaborative fan zine centered on
                Shikanoin Heizou, featuring original works from various artists and
                writers.
              </p>
              <img
                className="modal1-img"
                src={firstSlideModal}
                alt="First slide"
                loading="lazy"
              />
            </Modal.Body>
            <Modal.Footer className="justify-content-center">
              <Button
                variant="pink-custom"
                onClick={() =>
                  window.open("https://deerzou-zine.carrd.co/#", "_blank")
                }
              >
                Zine Link
              </Button>
            </Modal.Footer>
          </Modal>

          {/* Modal 2 */}
          <Modal show={showModal === 2} onHide={handleClose} centered>
            <Modal.Header closeButton>
              <Modal.Title>Travelogue</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                className="modal2-img"
                src={secondSlide}
                alt="Second slide"
                loading="lazy"

              />
            </Modal.Body>
          </Modal>

          {/* Modal 3 */}
          <Modal show={showModal === 3} onHide={handleClose} centered>
            <Modal.Header closeButton>
              <Modal.Title>Cocoon of Destruction</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <img
                className="modal3-img"
                src={thirdSlide}
                alt="Third slide"
                loading="lazy"
                style={{ width: "100%" }}
              />
              <p>Full Print (11x17") Illustration</p>
            </Modal.Body>
          </Modal>
        </section>

          {/* Contact Me Section */}
          <section id="contact-me" className="contact-me-main-wrapper">

            <div className="works-header-container">
              <p className="works-header-text">Contact Me</p>
            </div>

            <form id="contactForm" onSubmit={(e) => { e.preventDefault(); handleSubmit(e); }}>
              <div className="form-group">
                <label htmlFor="inputEmail1">Email address</label>
                <input type="email" className="form-control" id="inputEmail1" placeholder="*Enter email" required />
              </div>

              <div className="form-group">
                <label htmlFor="inputName1">Name</label>
                <input type="text" className="form-control" id="inputName1" placeholder="*Name" required />
              </div>

              <div className="form-group">
                <label htmlFor="inputMessage">Message</label>
                <textarea className="form-control" id="inputMessage" placeholder="Message" rows="5"></textarea>
              </div>

              <button type="submit" className="btn btn-pink-custom">Submit</button>
            </form>
          </section>

      </main>
    </>
  );
}

export default App;
