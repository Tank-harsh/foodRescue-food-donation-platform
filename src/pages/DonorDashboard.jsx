import { Link } from 'react-router-dom'
import { donorListings, dummyDonorName } from '../data/dummyData.js'
import './DonorDashboard.css'

function DonorDashboard() {
  // BACKEND (later): the logged-in donor's name and listings will come from your API
  const donorName = dummyDonorName
  const myListings = donorListings

  const totalDonations = myListings.filter((l) => l.status === 'Completed').length

  return (
    <div className="donor-page">
      <div className="dashboard-container">
        <h2>Welcome, {donorName}</h2>
        <p className="summary">Total Completed Donations: <strong>{totalDonations}</strong></p>

        <Link to="/post-listing" className="post-btn">+ Post New Listing</Link>

        <h3>My Listings</h3>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Quantity</th>
              <th>Pickup Time</th>
              <th>City</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {myListings.map((listing) => (
              <tr key={listing.id}>
                <td>{listing.itemName}</td>
                <td>{listing.quantity}</td>
                <td>{listing.pickupTime}</td>
                <td>{listing.city}</td>
                <td className={listing.status.toLowerCase()}>{listing.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default DonorDashboard
