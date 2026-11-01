import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { allListings } from '../data/dummyData.js'
import './ListingDetail.css'

function ListingDetail() {
  // Grab the :id from the URL (/listings/3 -> id = "3")
  const { id } = useParams()

  // BACKEND (later): fetch('/api/listings/' + id) instead of searching dummy data
  const [listing, setListing] = useState(
    allListings.find((l) => l.id === Number(id))
  )

  const handleClaim = () => {
    // BACKEND (later): send a PUT/PATCH request to claim this listing
    setListing({ ...listing, status: 'Reserved' })
    alert('Listing claimed successfully (demo only)')
  }

  // Listing not found
  if (!listing) {
    return (
      <div className="detail-page">
        <p>Listing not found.</p>
        <Link to="/listings">&larr; Back to Listings</Link>
      </div>
    )
  }

  return (
    <div className="detail-page">
      <div className="detail-container">
        <h2>{listing.itemName}</h2>
        <p><strong>Quantity:</strong> {listing.quantity}</p>
        <p><strong>Food Type:</strong> {listing.foodType}</p>
        <p><strong>Pickup Time:</strong> {listing.pickupTime}</p>
        <p><strong>City:</strong> {listing.city}</p>
        <p><strong>Donor:</strong> {listing.donorName}</p>
        <p><strong>Status:</strong> {listing.status}</p>

        <button onClick={handleClaim} disabled={listing.status !== 'Available'}>
          Claim This Listing
        </button>

        <br /><br />
        <Link to="/listings">&larr; Back to Listings</Link>
      </div>
    </div>
  )
}

export default ListingDetail
