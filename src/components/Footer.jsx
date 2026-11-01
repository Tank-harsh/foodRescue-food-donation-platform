import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      {/* Your old "about" block from the Angular project (kept, still commented out):
      <div id="about-area">
        <div>
          <h2>CONTACT US</h2>
          <p>(800) 280-3298</p>
          <p>Suite 228 Stamford , CT 06905 </p>
          <p>Info@foodrescue.us</p>
        </div>
        <div>
          <h2>ADDITIONAL RESOURCES</h2>
          <p>History</p>
          <p>Our Team</p>
          <p>Financial</p>
          <p>Privacy Policy</p>
          <p>Team of Service</p>
        </div>
        <div>
          <h2>ABOUT US</h2>
          <p>Food Rescue US is dedicated to reducing wasted food and increasing food access.
            By keeping food out of landfills, we reduce greenhouse gas emissions that contribute
            to climate change. Through our proprietary web-based app, we engage volunteers and food
            donors to directly transfer nutritious excess food to social service agencies serving people experiencing food
            insecurity.</p>
        </div>
      </div>
      */}
      <div>
        <p>&copy; {currentYear} FoodRescue. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
