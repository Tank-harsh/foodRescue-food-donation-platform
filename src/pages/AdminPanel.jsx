import { useState } from 'react'
import { adminStats, pendingNgoList } from '../data/dummyData.js'
import './AdminPanel.css'

function AdminPanel() {
  // BACKEND (later): these stats and the pending NGO list will come from your API
  const { totalUsers, totalListings, totalCompletedPickups } = adminStats
  const [pendingNgos, setPendingNgos] = useState(pendingNgoList)

  const approveNgo = (user) => {
    // BACKEND (later): tell your API this NGO is approved
    setPendingNgos(pendingNgos.filter((u) => u.id !== user.id))
    alert(user.name + ' has been verified and approved (demo only)')
  }

  const rejectNgo = (user) => {
    // BACKEND (later): tell your API this NGO is rejected
    setPendingNgos(pendingNgos.filter((u) => u.id !== user.id))
    alert(user.name + ' has been rejected (demo only)')
  }

  return (
    <div className="admin-page">
      <div className="admin-container">
        <h2>Admin Panel</h2>

        <div className="stats">
          <div className="stat-box">
            <h3>{totalUsers}</h3>
            <p>Total Users</p>
          </div>
          <div className="stat-box">
            <h3>{totalListings}</h3>
            <p>Total Listings</p>
          </div>
          <div className="stat-box">
            <h3>{totalCompletedPickups}</h3>
            <p>Completed Pickups</p>
          </div>
        </div>

        <h3>Pending NGO Verifications</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>City</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingNgos.map((ngo) => (
              <tr key={ngo.id}>
                <td>{ngo.name}</td>
                <td>{ngo.email}</td>
                <td>{ngo.city}</td>
                <td>{ngo.phone}</td>
                <td>
                  <button className="approve" onClick={() => approveNgo(ngo)}>Approve</button>
                  <button className="reject" onClick={() => rejectNgo(ngo)}>Reject</button>
                </td>
              </tr>
            ))}
            {pendingNgos.length === 0 && (
              <tr>
                <td colSpan="5">No pending verifications.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminPanel
