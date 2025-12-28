import React from "react";
import "./Pages.css";

const Home = () => {
  return (
    <div className="home-content">
      <section className="hero-section">
        <div className="hero-overlay">
          <h1>Modern & Creative Template</h1>
          <p>
            We are a passionate digital design agency that specializes in
            beautiful and easy-to-use digital design & web development
            services..
          </p>
          <div className="hero-btns">
            <button className="btn-filled">Learn More</button>
            <button className="btn-outline">Get Started</button>
          </div>
        </div>
      </section>

      <section className="welcome-section">
        <span className="section-subtitle">Welcome</span>
        <h2>
          We are a passionate{" "}
          <small>
            <i>digital design agency</i>
          </small>{" "}
          that specializes in beautiful and{" "}
          <small>
            <i>easy-to-use</i>
          </small>{" "}
          digital design & web{" "}
          <small>
            <i>development</i>
          </small>{" "}
          services.
        </h2>
        <p>
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry when an unknown printer took a galley of type and scrambled
          it to make a type specimen book .It has survived not only five
          centuries.
        </p>
        <button className="btn-minimal">View Works</button>
      </section>

      <section className="features-section">
        <div className="features-header">
          <div className="header-title-row">
            <h3>Our Features</h3>
            <p className="header-desc">
              Nulla metus metus ullamcorper vel tincidunt sed euismod nibh{" "}
              <br />
              Quisque volutpat condimentum velit class aptent.
            </p>
          </div>
          <div className="header-underline">
            <span className="dot active"></span>
            <span className="dot"></span>
            <hr />
          </div>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <h4>Creative Design</h4>
            <p>
              Nulla metus metus ullamcorper vel tincidunt sed euismod nibh
              Quisque volutpat condimentum velit class aptent taciti sociosqu.
            </p>
          </div>

          <div className="feature-card">
            <h4>User Experience</h4>
            <p>
              Nulla metus metus ullamcorper vel tincidunt sed euismod nibh
              Quisque volutpat condimentum velit class aptent taciti sociosqu.
            </p>
          </div>

          <div className="feature-card">
            <h4>Customizability</h4>
            <p>
              Nulla metus metus ullamcorper vel tincidunt sed euismod nibh
              Quisque volutpat condimentum velit class aptent taciti sociosqu.
            </p>
          </div>

          <div className="feature-card">
            <h4>Retina Ready</h4>
            <p>
              Nulla metus metus ullamcorper vel tincidunt sed euismod nibh
              Quisque volutpat condimentum velit class aptent taciti sociosqu.
            </p>
          </div>

          <div className="feature-card">
            <h4>Fully Responsive</h4>
            <p>
              Nulla metus metus ullamcorper vel tincidunt sed euismod nibh
              Quisque volutpat condimentum velit class aptent taciti sociosqu.
            </p>
          </div>

          <div className="feature-card">
            <h4>Custom Support</h4>
            <p>
              Nulla metus metus ullamcorper vel tincidunt sed euismod nibh
              Quisque volutpat condimentum velit class aptent taciti sociosqu.
            </p>
          </div>
        </div>
      </section>

      <section className="works-section">
        <div className="works-header">
          <div className="header-title-row">
            <h3>Our Works</h3>
            <p className="header-desc">
              Nulla metus metus ullamcorper vel tincidunt sed euismod nibh{" "}
              <br />
              Quisque volutpat condimentum velit class aptent.
            </p>
          </div>
          <div className="header-underline">
            <span className="dot active"></span>
            <span className="dot"></span>
            <hr />
          </div>

          <div className="portfolio-filter">
            <span className="filter-item">ALL</span>
            <span className="filter-item">BRAND</span>
            <span className="filter-item">DESIGN</span>
            <span className="filter-item">GRAPHIC</span>
          </div>
        </div>

        <div className="portfolio-grid">
          <div className="portfolio-item">
            <h4>Design in Focus</h4>
          </div>
          <div className="portfolio-item">
            <h4>Crafted with Passion</h4>
          </div>
          <div className="portfolio-item">
            <h4>Creative Spotlight</h4>
          </div>
          <div className="portfolio-item">
            <h4>Pixel-Perfect Project</h4>
          </div>
          <div className="portfolio-item">
            <h4>Made with Code & Creativity</h4>
          </div>
          <div className="portfolio-item">
            <h4>Interactive Showcase</h4>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="team-header">
          <div className="header-title-row">
            <h3>Our Team</h3>
            <p className="header-desc">
              Nulla metus metus ullamcorper vel tincidunt sed euismod nibh{" "}
              <br />
              Quisque volutpat condimentum velit class aptent.
            </p>
          </div>
          <div className="header-underline">
            <span className="dot active"></span>
            <span className="dot"></span>
           <hr className="underline-line" />
          </div>
        </div>

        <div className="team-grid">
          <div className="team-card">
            <div className="team-circle">
              <h4>Manager</h4>
            </div>
            <div className="team-info">
              <h5>Alex Smith</h5>
              <div className="info-underline"></div>
              <p>UI/UX Designer</p>
            </div>
          </div>

          <div className="team-card">
            <div className="team-circle">
              <h4>Assistant Manager</h4>
            </div>
            <div className="team-info">
              <h5>Sassy</h5>
              <div className="info-underline"></div>
              <p>Graphic Designer</p>
            </div>
          </div>

          <div className="team-card">
            <div className="team-circle">
              <h4>Team Lead</h4>
            </div>
            <div className="team-info">
              <h5>John</h5>
              <div className="info-underline"></div>
              <p>Project Management</p>
            </div>
          </div>

          <div className="team-card">
            <div className="team-circle">
              <h4>Developer</h4>
            </div>
            <div className="team-info">
              <h5>James</h5>
              <div className="info-underline"></div>

              <p>Phython Developer</p>
            </div>
          </div>
        </div>
      </section>

<section className="pricing-section">
  <div className="section-header">
    <div className="header-title-row">
      <h3>Our Pricing</h3>
      <p className="header-desc">
        Nulla metus metus ullamcorper vel tincidunt sed euismod nibh <br />
        Quisque volutpat condimentum velit class aptent.
      </p>
    </div>
    <div className="header-underline">
      <span className="dot active"></span>
      <span className="dot"></span>
      <hr className="underline-line" />
    </div>
  </div>

  <div className="pricing-grid">
    {[
      { plan: 'FREE', price: '0' },
      { plan: 'BASIC', price: '10' },
      { plan: 'STANDARD', price: '30' },
      { plan: 'PREMIUM', price: '80' }
    ].map((item, index) => (
      <div key={index} className={`pricing-card ${item.plan === 'STANDARD' ? 'featured' : ''}`}>
        {item.plan === 'STANDARD' && <div className="ribbon">Best Value</div>}
        <h4>{item.plan}</h4>
        <div className="price"><sup>$</sup>{item.price}<span>/month</span></div>
        <ul>
          <li>10 GB Disk Space</li>
          <li>15 Domain Names</li>
          <li>4 Email Address</li>
          <li>Enhanced Security</li>
          <li>Unlimited Support</li>
        </ul>
        <button className="btn-view-work">Purchase Now</button>
      </div>
    ))}
  </div>
</section>

<section className="clients-section">
  <div className="clients-main-content">
    <div className="clients-intro">
      <span className="subtitle-small">What</span>
      <h2 className="main-title">Our Clients</h2>
      <span className="subtitle-small">Say</span>
    </div>

    <div className="testimonial-wrapper">
      <div className="client-avatar">
        <div className="avatar-circle"></div>
      </div>
      <div className="testimonial-text">
        <p>
          "Nulla metus metus ullamcorper vel tincidunt sed euismod nibh Quisque volutpat 
          condimentum velit class aptent taciti sociosqu ad litora torquent per conubia nostra."
        </p><br></br>
        <div className="client-details">
          <strong>Alexa Smith</strong><br></br>
          <span>evento customer</span>
        </div>
      </div>
    </div>
  </div>

  <div className="clients-logo-bar">
    <span>envato</span>
    <span>envato</span>
    <span>envato</span>
    <span>envato</span>
    <span>envato</span>
    <span>envato</span>
  </div>
</section>

<section className="blog-section">
  <div className="section-header">
    <div className="header-title-row">
      <h3>Our Blog</h3>
      <p className="header-desc">
        Nulla metus metus ullamcorper vel tincidunt sed euismod nibh <br />
        Quisque volutpat condimentum velit class aptent.
      </p>
    </div>
    <div className="header-underline">
      <span className="dot active"></span>
      <span className="dot"></span>
      <hr className="underline-line" />
    </div>
  </div>

  <div className="blog-grid">
    <div className="blog-card blog-left">
      <div className="blog-content">
        <span className="blog-date">06 August 2018</span>
        <h4>How Ubiquity Became a Liability for Burberry.</h4>
        <p className="blog-author">WordPress ThemeForest</p>
      </div>
      <div className="blog-text-placeholder">
        <span>MOUNTAINS</span>
      </div>
    </div>

    <div className="blog-card blog-right">
      <div className="blog-text-placeholder">
        <span>CRACKERS</span>
      </div>
      <div className="blog-content">
        <span className="blog-date">06 August 2018</span>
        <h4>How Ubiquity Became a Liability for Burberry.</h4>
        <p className="blog-author">WordPress ThemeForest</p>
      </div>
    </div>

    <div className="blog-card blog-left">
      <div className="blog-content">
        <span className="blog-date">06 August 2018</span>
        <h4>How Ubiquity Became a Liability for Burberry.</h4>
        <p className="blog-author">WordPress ThemeForest</p>
      </div>
      <div className="blog-text-placeholder">
        <span>SNOW VIEW</span>
      </div>
    </div>

    <div className="blog-card blog-right">
      <div className="blog-text-placeholder">
        <span>CYCLING</span>
      </div>
      <div className="blog-content">
        <span className="blog-date">06 August 2018</span>
        <h4>How Ubiquity Became a Liability for Burberry.</h4>
        <p className="blog-author">WordPress ThemeForest</p>
      </div>
    </div>
  </div>
</section>

<section className="contact-section">
  <div className="section-header">
    <div className="header-title-row">
      <h3>Contact Us</h3>
      <p className="header-desc">
        Nulla metus metus ullamcorper vel tincidunt sed euismod nibh <br />
        Quisque volutpat condimentum velit class aptent.
      </p>
    </div>
    <div className="header-underline">
      <span className="dot active"></span>
      <span className="dot"></span>
      <hr className="underline-line" />
    </div>
  </div>

  <div className="contact-grid">
    <div className="contact-details">
      <div className="contact-item">
        <div className="contact-label-row">
          <span className="contact-icon">📱</span>
          <h4>Phone</h4>
        </div>
        <div className="contact-data">
          <p>+20 010 251 789 18 , 251 789 18</p>
        </div>
      </div>

      <div className="contact-item">
        <div className="contact-label-row">
          <span className="contact-icon">✉</span>
          <h4>Email</h4>
        </div>
        <div className="contact-data">
          <p>aruna@gmail.com</p>
        </div>
      </div>

      <div className="contact-item">
        <div className="contact-label-row">
          <span className="contact-icon">📍</span>
          <h4>Address</h4>
        </div>
        <div className="contact-data">
          <p>4655 Carter Street, Olney, Illinois</p>
          <p>4961 Wescam Court, Reno, Nevada</p>
        </div>
      </div>
    </div>


    <form className="contact-form">
      <div className="form-row">
        <input type="text" placeholder="Name" />
        <input type="email" placeholder="Email" />
      </div>
      <input type="text" placeholder="Subject" className="full-width-input" />
      <textarea placeholder="Message" rows="5"></textarea>
      <div className="form-submit-container">
        <button type="submit" className="btn-send">Send Message</button>
      </div>
    </form>
  </div>
</section>

<footer className="main-footer">
  <div className="footer-content">
    <div className="social-links">
      <a href="#" aria-label="Facebook">facebook</a>
      <a href="#" aria-label="Twitter">twitter</a>
      <a href="#" aria-label="LinkedIn">linkedin</a>
      <a href="#" aria-label="Pinterest">pinterest</a>
    </div>

    <div className="footer-copyright">
      <p>© 2018 UI-ThemeZ. All Rights Reserved.</p>
    </div>
  </div>
</footer>

</div>
);
};
export default Home;
