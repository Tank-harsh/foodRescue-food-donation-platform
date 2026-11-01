import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ngoClaimedListings, dummyNgoName } from '../data/dummyData.js'
import './NgoDashboard.css'

function NgoDashboard() {
  // BACKEND (later): the logged-in NGO's name and claimed listings will come from your API
  const ngoName = dummyNgoName
  const [claimedListings, setClaimedListings] = useState(ngoClaimedListings)

  const totalReceived = claimedListings.filter((l) => l.status === 'Completed').length

  const markAsCompleted = (listing) => {
    // BACKEND (later): send an update request to your API here
    // Make a new list where only the clicked listing has status 'Completed'
    setClaimedListings(
      claimedListings.map((l) =>
        l.id === listing.id ? { ...l, status: 'Completed' } : l
      )
    )
  }

  return (
    <div className="ngo-page">
      <div className="dashboard-container">
        <h2>Welcome, {ngoName}</h2>
        <p className="summary">Total Food Received: <strong>{totalReceived}</strong></p>

        <Link to="/listings" className="browse-btn">Browse More Listings</Link>

        <h3>Claimed Listings</h3>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity</th>
              <th>Donor</th>
              <th>Pickup Time</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {claimedListings.map((listing) => (
              <tr key={listing.id}>
                <td>{listing.itemName}</td>
                <td>{listing.quantity}</td>
                <td>{listing.donorName}</td>
                <td>{listing.pickupTime}</td>
                <td className={listing.status.toLowerCase()}>{listing.status}</td>
                <td>
                  {listing.status === 'Reserved' && (
                    <button onClick={() => markAsCompleted(listing)}>
                      Mark Completed
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default NgoDashboard
