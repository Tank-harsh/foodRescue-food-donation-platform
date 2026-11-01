import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './PostListing.css'

function PostListing() {
  const [newListing, setNewListing] = useState({
    itemName: '',
    quantity: '',
    foodType: '',
    pickupTime: '',
    city: '',
    donorName: '',
  })

  const navigate = useNavigate()

  // Updates whichever field the user is typing in (matched by the input's "name")
  const handleChange = (e) => {
    setNewListing({ ...newListing, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // BACKEND (later): send newListing to your Express POST /api/listings route here
    console.log('New listing submitted:', newListing)
    alert('Food listing posted successfully (demo only - no backend connected yet)')
    navigate('/listings')
  }

  return (
    <div className="post-page">
      <div className="form-container">
        <h2>Post Surplus Food</h2>
        <form onSubmit={handleSubmit}>
          <label>Food Item Name</label>
          <input type="text" name="itemName" value={newListing.itemName} onChange={handleChange} required placeholder="e.g. Veg Biryani" />

          <label>Quantity</label>
          <input type="text" name="quantity" value={newListing.quantity} onChange={handleChange} required placeholder="e.g. 10 kg" />

          <label>Food Type</label>
          <select name="foodType" value={newListing.foodType} onChange={handleChange} required>
            <option value="">Select type</option>
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
            <option value="Bakery">Bakery</option>
            <option value="Fruits">Fruits</option>
            <option value="Dairy">Dairy</option>
          </select>

          <label>Pickup Time Window</label>
          <input type="text" name="pickupTime" value={newListing.pickupTime} onChange={handleChange} required placeholder="e.g. 6 PM - 8 PM" />

          <label>City</label>
          <input type="text" name="city" value={newListing.city} onChange={handleChange} required placeholder="Enter city" />

          <label>Donor / Business Name</label>
          <input type="text" name="donorName" value={newListing.donorName} onChange={handleChange} required placeholder="e.g. Spice Villa Restaurant" />

          <button type="submit">Post Listing</button>
        </form>
      </div>
    </div>
  )
}

export default PostListing
