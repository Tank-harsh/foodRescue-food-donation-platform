// ------------------------------------------------------------------
// DUMMY DATA - the same data that was inside your Angular components.
// It now lives in ONE file, so every page uses the same data.
//
// BACKEND (later): when Express + MongoDB are ready, you will delete
// this file and load the data with fetch() instead.
//
// Shape of the data (useful when you create your MongoDB schemas):
//
//   Listing: { id, itemName, quantity, foodType, pickupTime, city, status, donorName }
//            foodType: 'Veg' | 'Non-Veg' | 'Bakery' | 'Fruits' | 'Dairy'
//            status:   'Available' | 'Reserved' | 'Completed' | 'Expired'
//
//   User:    { id, name, email, role, city, phone }
//            role: 'Donor' | 'NGO' | 'Admin'
// ------------------------------------------------------------------

// Used by: Browse Listings page and Listing Detail page
export const allListings = [
  { id: 1, itemName: 'Veg Biryani', quantity: '10 kg', foodType: 'Veg', pickupTime: '6 PM - 8 PM', city: 'Pune', status: 'Available', donorName: 'Spice Villa Restaurant' },
  { id: 2, itemName: 'Bread Loaves', quantity: '50 pcs', foodType: 'Bakery', pickupTime: '5 PM - 7 PM', city: 'Mumbai', status: 'Reserved', donorName: 'City Bakery' },
  { id: 3, itemName: 'Fruit Basket', quantity: '20 kg', foodType: 'Fruits', pickupTime: '4 PM - 6 PM', city: 'Pune', status: 'Available', donorName: 'Fresh Mart' },
  { id: 4, itemName: 'Packed Meals', quantity: '100 boxes', foodType: 'Non-Veg', pickupTime: '7 PM - 9 PM', city: 'Delhi', status: 'Completed', donorName: 'Grand Hotel' },
]

// Used by: Donor Dashboard (listings of the logged-in donor)
export const donorListings = [
  { id: 1, itemName: 'Veg Biryani', quantity: '10 kg', foodType: 'Veg', pickupTime: '6 PM - 8 PM', city: 'Pune', status: 'Available', donorName: 'Spice Villa Restaurant' },
  { id: 5, itemName: 'Paneer Curry', quantity: '8 kg', foodType: 'Veg', pickupTime: '7 PM - 9 PM', city: 'Pune', status: 'Reserved', donorName: 'Spice Villa Restaurant' },
  { id: 6, itemName: 'Rice Packets', quantity: '30 boxes', foodType: 'Veg', pickupTime: '5 PM - 6 PM', city: 'Pune', status: 'Completed', donorName: 'Spice Villa Restaurant' },
]

// Used by: NGO Dashboard (listings claimed by the logged-in NGO)
export const ngoClaimedListings = [
  { id: 2, itemName: 'Bread Loaves', quantity: '50 pcs', foodType: 'Bakery', pickupTime: '5 PM - 7 PM', city: 'Mumbai', status: 'Reserved', donorName: 'City Bakery' },
  { id: 4, itemName: 'Packed Meals', quantity: '100 boxes', foodType: 'Non-Veg', pickupTime: '7 PM - 9 PM', city: 'Delhi', status: 'Completed', donorName: 'Grand Hotel' },
]

// Used by: Admin Panel (NGOs waiting for approval)
export const pendingNgoList = [
  { id: 10, name: 'Hope Foundation', email: 'contact@hopefoundation.org', role: 'NGO', city: 'Mumbai', phone: '9876543210' },
  { id: 11, name: 'Helping Hands Trust', email: 'info@helpinghands.org', role: 'NGO', city: 'Pune', phone: '9876500000' },
]

// Used by: Home page "Our Impact" section
export const impactStats = {
  totalMealsSaved: 1240,
  totalDonors: 35,
  totalNgos: 18,
}

// Used by: Admin Panel statistics
export const adminStats = {
  totalUsers: 53,
  totalListings: 4,
  totalCompletedPickups: 2,
}

// Dummy "logged-in" names. BACKEND (later): these come from the login response.
export const dummyDonorName = 'Spice Villa Restaurant'
export const dummyNgoName = 'Hope Foundation'
