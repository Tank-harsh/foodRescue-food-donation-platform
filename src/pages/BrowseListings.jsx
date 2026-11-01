import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allListings } from '../data/dummyData.js'
import './BrowseListings.css'

function BrowseListings() {
  const [searchCity, setSearchCity] = useState('')

  // BACKEND (later): replace this with data fetched from your API
  // (useState([]) + useEffect + fetch('/api/listings'))
  const listings = allListings

  // Simple filter by city (matches on typed text)
  const filteredListings = listings.filter((listing) =>
    listing.city.toLowerCase().includes(searchCity.trim().toLowerCase())
  )

  return (
    <div className="browse-page">
      <div className="page-container">
        <h2>Available Food Listings</h2>

        <input
          type="text"
          className="search-box"
          placeholder="Search by city..."
          value={searchCity}
          onChange={(e) => setSearchCity(e.target.value)}
        />

        <div className="listing-grid">
          {/* .map() = the React way of doing *ngFor */}
          {filteredListings.map((listing) => (
            <div className="listing-card" key={listing.id}>
              <h3>{listing.itemName}</h3>
              <p><strong>Quantity:</strong> {listing.quantity}</p>
              <p><strong>Type:</strong> {listing.foodType}</p>
              <p><strong>Pickup:</strong> {listing.pickupTime}</p>
              <p><strong>City:</strong> {listing.city}</p>
              <p><strong>Donor:</strong> {listing.donorName}</p>
              <p className={'status ' + listing.status.toLowerCase()}>{listing.status}</p>
              <Link to={'/listings/' + listing.id}>View Details</Link>
            </div>
          ))}

          {/* && = the React way of doing *ngIf */}
          {filteredListings.length === 0 && <p>No listings found for this city.</p>}
        </div>
      </div>
    </div>
  )
}

export default BrowseListings
