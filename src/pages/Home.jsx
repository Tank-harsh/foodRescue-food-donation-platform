import HeroSlider from '../components/HeroSlider.jsx'
import { impactStats } from '../data/dummyData.js'
import './Home.css'

function Home() {
  // BACKEND (later): these numbers will come from your Express API
  const { totalMealsSaved, totalDonors, totalNgos } = impactStats

  return (
    <div className="home-page">
      {/* Sliding banner with text on the pictures */}
      <HeroSlider />

      {/* how-it-works section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <h3>1. Post</h3>
            <p>Donors post surplus food with quantity and pickup time.</p>
          </div>
          <div className="step">
            <h3>2. Claim</h3>
            <p>NGOs browse listings and claim what they need.</p>
          </div>
          <div className="step">
            <h3>3. Pickup</h3>
            <p>Food gets picked up and delivered to people in need.</p>
          </div>
        </div>
      </section>

      {/* who-uses section */}
      <section className="who-uses">
        <h2>Who Uses <span className="highlight">FoodRescue</span></h2>
        <p className="subtitle">From students to 5-star hotels — everyone benefits</p>

        <div className="users-grid">
          <div className="user-card">
            <div className="user-icon">🎓</div>
            <h3>Students</h3>
            <p>Free hot meal instead of skipping dinner</p>
          </div>

          <div className="user-card">
            <div className="user-icon">🏠</div>
            <h3>Families</h3>
            <p>Safe, dignified food pickup nearby</p>
          </div>

          <div className="user-card">
            <div className="user-icon">🍽️</div>
            <h3>Restaurants</h3>
            <p>Save ₹5,000/month on waste + good PR</p>
          </div>

          <div className="user-card">
            <div className="user-icon">💑</div>
            <h3>Wedding Caterers</h3>
            <p>200 plates left? Donate, not dump</p>
          </div>

          <div className="user-card">
            <div className="user-icon">🏢</div>
            <h3>Office Canteens</h3>
            <p>50 sandwiches at 5 PM? Share them!</p>
          </div>

          <div className="user-card">
            <div className="user-icon">👨‍🍳</div>
            <h3>Home Cooks</h3>
            <p>"Made too much!" → Share with neighbors</p>
          </div>
        </div>
      </section>

      {/* impact-stats section */}
      <section className="impact-stats">
        <h2>Our Impact</h2>
        <div className="stats">
          <div className="stat-box">
            <h3>{totalMealsSaved}</h3>
            <p>Meals Saved</p>
          </div>
          <div className="stat-box">
            <h3>{totalDonors}</h3>
            <p>Active Donors</p>
          </div>
          <div className="stat-box">
            <h3>{totalNgos}</h3>
            <p>Partner NGOs</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
