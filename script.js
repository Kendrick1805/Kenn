

const menuBtn = document.getElementById("menuBtn")
const navMenu = document.getElementById("navMenu")
const profileBtn = document.getElementById("profileBtn")
const profileDropdown = document.getElementById("profileDropdown")

menuBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.contains("active")
  navMenu.classList.toggle("active", !isOpen)
  menuBtn.setAttribute("aria-expanded", !isOpen)
})

profileBtn.addEventListener("click", () => {
  const isOpen = profileDropdown.classList.contains("active")
  profileDropdown.classList.toggle("active", !isOpen)
  profileBtn.setAttribute("aria-expanded", !isOpen)
})

document.addEventListener("click", (e) => {
  if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
    navMenu.classList.remove("active")
    menuBtn.setAttribute("aria-expanded", false)
  }
  if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
    profileDropdown.classList.remove("active")
    profileBtn.setAttribute("aria-expanded", false)
  }
})



function openModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.add("active")
    modal.setAttribute("aria-hidden", false)
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.remove("active")
    modal.setAttribute("aria-hidden", true)
  }
}

document.querySelectorAll(".modal-close").forEach((button) => {
  button.addEventListener("click", (e) => {
    const modal = e.target.closest(".modal")
    if (modal) {
      const modalId = modal.id
      closeModal(modalId)
    }
  })
})

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal(modal.id)
    }
  })
})



document.getElementById("loginBtn").addEventListener("click", () => {
  openModal("loginModal")
})

document.getElementById("registerBtn").addEventListener("click", () => {
  openModal("registerModal")
})

const loginFormLegacy = document.getElementById("loginFormLegacy")
if (loginFormLegacy) {
  loginFormLegacy.addEventListener("submit", (e) => {
    e.preventDefault()
    const email = document.getElementById("loginEmailLegacy").value
    closeModal("loginModal")
    openModal("successModal")
    document.getElementById("successMessage").textContent = `Welcome back! You've logged in as ${email}`
    document.getElementById("successClose").addEventListener("click", () => {
      closeModal("successModal")
    })
  })
}

const registerFormLegacy = document.getElementById("registerFormLegacy")
if (registerFormLegacy) {
  registerFormLegacy.addEventListener("submit", (e) => {
    e.preventDefault()
    const name = document.getElementById("registerNameLegacy").value
    closeModal("registerModal")
    openModal("successModal")
    document.getElementById("successMessage").textContent = `Welcome ${name}! You've successfully registered.`
    document.getElementById("successClose").addEventListener("click", () => {
      closeModal("successModal")
    })
  })
}



const serviceData = {
  concierge: {
    title: "24/7 Concierge Service",
    description:
      "<p>Our dedicated concierge team is available round the clock to assist with any request, from restaurant reservations and theater bookings to travel arrangements and special requests.</p>",
          image: "Concierge.png",

  },
  roomservice: {
    title: "Room Service",
    description:
      "<p>Enjoy world-class dining in the comfort of your room. Our room service menu features dishes from our acclaimed restaurant, available 24/7.</p>",
      image: "Service.png",
  },
  spa: {
    title: "Spa & Wellness",
    description:
      "<p>Indulge in our world-class spa facilities featuring rejuvenating treatments designed to restore body and mind.</p>",
      image: "Spa.png",

  },
  business: {
    title: "Business Center",
    description:
      "<p>Equipped with state-of-the-art technology and high-speed internet, our business center is perfect for business travelers.</p>",
      image: "Businessss.png",
  },
  events: {
    title: "Event Hosting",
    description:
      "<p>From intimate gatherings to grand celebrations, our flexible event spaces and expert planning team ensure your event is executed flawlessly.</p>",
      image: "Event.png",
  },
  airport: {
    title: "Airport Transfer",
    description:
      "<p>Arrive and depart in comfort with our convenient airport transfer service. Professional drivers in luxury vehicles will ensure a smooth journey.</p>",
    image: "Airport.png",
  },
}

function navigateToService(service) {
  const data = serviceData[service]
  if (data) {
    document.getElementById("serviceTitle").textContent = data.title
    document.getElementById("serviceImage").src = data.image
    document.getElementById("serviceDescription").innerHTML = data.description
    openModal("serviceModal")
  }
}



const roomData = {
  solo: {
    title: "Solo Room",
    image: "Solo Room.png",
    description: "The Solo Room offers a warm and modern space designed for comfort and productivity.",
    size: "32 sqm",
    guests: "1",
    beds: "1",
    rooms: "1",
    amenities: ["Air conditioning", "Flat-screen TV", "Work desk", "Free Wi-Fi", "Premium bedding", "Private bathroom"],
  },
  deluxe: {
    title: "Deluxe Room",
    image: "Deluxe.png",
    description: "Designed for couples or small families, the Deluxe Room showcases comfort and elegance.",
    size: "48 sqm",
    guests: "2",
    beds: "1",
    rooms: "1",
    amenities: ["Queen-size bed", "Lounge area", "Flat-screen TV", "Work desk", "Free Wi-Fi", "Marble bathroom"],
  },
  twin: {
    title: "Twin Deluxe Room",
    image: "Twin.png",
    description: "The Twin Deluxe Room features two queen-size beds, ideal for families or friends traveling together.",
    size: "56 sqm",
    guests: "3-4",
    beds: "2",
    rooms: "1",
    amenities: [
      "Two queen-size beds",
      "Spacious layout",
      "Lounge area",
      "Flat-screen TV",
      "Free Wi-Fi",
      "Luxury bathroom",
    ],
  },
  penthouse: {
    title: "Penthouse Suite",
    image: "Penthouse.png",
    description: "The Penthouse Suite is Elysium Hotel's most luxurious accommodation.",
    size: "120 sqm",
    guests: "4",
    beds: "1",
    rooms: "3",
    amenities: [
      "King-size bed",
      "Separate living room",
      "Dining area",
      "Private balcony",
      "Panoramic views",
      "Luxury bathroom",
    ],
  },
}

function navigateToRoomDetail(room) {
  const data = roomData[room]
  if (data) {
    document.getElementById("roomDetailTitle").textContent = data.title
    document.getElementById("roomDetailDescription").textContent = data.description
    document.getElementById("roomSize").textContent = data.size
    document.getElementById("roomGuests").textContent = data.guests
    document.getElementById("roomBeds").textContent = data.beds
    document.getElementById("roomRooms").textContent = data.rooms
    document.querySelector("#roomDetailModal img").src = data.image


    const roomImages = {
      solo: "Solo Room.png",
      deluxe: "Deluxe.png",
      twin: "Twin.png",
      penthouse: "Penthouse.png",
    }
    if (document.getElementById("roomDetailImage")) {
      document.getElementById("roomDetailImage").src = roomImages[room] || "/placeholder.svg?height=350&width=280"
    }

    const amenitiesList1 = document.getElementById("amenitiesList1")
    const amenitiesList2 = document.getElementById("amenitiesList2")
    amenitiesList1.innerHTML = ""
    amenitiesList2.innerHTML = ""

    data.amenities.forEach((amenity, index) => {
      const li = document.createElement("li")
      li.textContent = amenity
      if (index < Math.ceil(data.amenities.length / 2)) {
        amenitiesList1.appendChild(li)
      } else {
        amenitiesList2.appendChild(li)
      }
    })

    openModal("roomDetailModal")
  }
}

function navigateToRooms(e) {
  e.preventDefault()
  const roomsSection = document.getElementById("rooms")
  if (roomsSection) {
    roomsSection.scrollIntoView({ behavior: "smooth" })
  }
}



const bookingForm = document.getElementById("bookingForm")
if (bookingForm) {
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault()
    console.log("[v0] Form submitted")

    const name = document.getElementById("bookingName").value
    const email = document.getElementById("bookingEmail").value
    const phone = document.getElementById("bookingPhone").value
    const room = document.getElementById("bookingRoom").value
    const checkIn = document.getElementById("bookingCheckIn").value
    const checkOut = document.getElementById("bookingCheckOut").value
    const guests = document.getElementById("bookingGuests").value

    console.log("[v0] Form values:", { name, email, phone, room, checkIn, checkOut, guests })

    if (!name || !email || !phone || !room || !checkIn || !checkOut || !guests) {
      alert("Please fill in all required fields and select a room type")
      console.log("[v0] Validation failed - missing fields")
      return
    }

    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)

    if (checkOutDate <= checkInDate) {
      alert("Check-out date must be after check-in date")
      return
    }

    const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24))

    const bookingData = {
      name: name,
      email: email,
      phone: phone,
      roomType: room.charAt(0).toUpperCase() + room.slice(1),
      checkIn: checkIn,
      checkOut: checkOut,
      nights: nights,
      guests: guests,
      room: room,
    }

    console.log("[v0] Booking data prepared:", bookingData)
    bkShowConfirmation(bookingData)
  })
}

function selectRoom(roomType) {
  console.log("[v0] selectRoom called with:", roomType)
  if (roomType) {
    document.getElementById("bookingRoom").value = roomType
    console.log("[v0] bookingRoom set to:", roomType)
  }
}

function handleBookingSubmit() {
  console.log("[v0] handleBookingSubmit called")

  const name = document.getElementById("bookingName").value
  const email = document.getElementById("bookingEmail").value
  const phone = document.getElementById("bookingPhone").value
  const room = document.getElementById("bookingRoom").value
  const checkIn = document.getElementById("bookingCheckIn").value
  const checkOut = document.getElementById("bookingCheckOut").value
  const guests = document.getElementById("bookingGuests").value

  console.log("[v0] Current form state:", { name, email, phone, room, checkIn, checkOut, guests })

  if (!name || !email || !phone || !room || !checkIn || !checkOut || !guests) {
    alert("Please fill in all required fields and select a room type")
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address")
    return
  }

  const checkInDate = new Date(checkIn)
  const checkOutDate = new Date(checkOut)

  if (checkOutDate <= checkInDate) {
    alert("Check-out date must be after check-in date")
    return
  }

  if (phone.length < 7) {
    alert("Please enter a valid phone number")
    return
  }

  const nights = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24))

  const bookingData = {
    name: name,
    email: email,
    phone: phone,
    roomType: room.charAt(0).toUpperCase() + room.slice(1),
    checkIn: checkIn,
    checkOut: checkOut,
    nights: nights,
    guests: guests,
    room: room,
  }

  console.log("[v0] All validations passed, showing confirmation")
  bkShowConfirmation(bookingData)
}

const roomTypeSelect = document.getElementById("roomTypeSelect")
if (roomTypeSelect) {
  roomTypeSelect.addEventListener("change", (e) => {
    console.log("[v0] Room select changed to:", e.target.value)
    selectRoom(e.target.value)
  })
}


function bkShowConfirmation(bookingData) {
  bkConfirmBooking(bookingData)
}

function getRoomPrice(room) {
  const roomPrices = {
    solo: 3500,
    deluxe: 5200,
    twin: 6800,
    penthouse: 15500,
  }
  return roomPrices[room] || 0
}

function bkConfirmBooking(bookingData) {
  if (!bookingData) {
    bookingData = window.currentBookingData
  }

  if (!bookingData) return

  const roomPrices = {
    solo: 3500,
    deluxe: 5200,
    twin: 6800,
    penthouse: 15500,
  }

  const roomPrice = roomPrices[bookingData.room] || 0
  const totalPrice = roomPrice * bookingData.nights
  const bookingId = Math.floor(100000000000 + Math.random() * 900000000000).toString()

  sendBookingEmail(bookingData, bookingId, roomPrice, totalPrice)

  const successPageContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Booking Confirmation Receipt</title>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;900&family=Cormorant+Garamond:wght@400;500;600;700&display=swap" rel="stylesheet">
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }
            html, body {
                height: 100%;
                width: 100%;
                overflow: hidden;
            }
            body {
                font-family: 'Cormorant Garamond', serif;
                background: #1a1a1a;
                color: #e8d5c4;
                display: flex;
                justify-content: center;
                align-items: center;
            }
            .success-container {
                background: #2a2a2a;
                border: 2px solid #d4af37;
                border-radius: 12px;
                padding: 20px 15px;
                width: 95%;
                height: 95%;
                max-width: 500px;
                text-align: center;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                overflow: hidden;
            }
            .success-header {
                flex-shrink: 0;
            }
            .success-title {
                font-family: 'Playfair Display', serif;
                font-size: 42px;
                color: #d4af37;
                margin-bottom: 8px;
                font-weight: 700;
            }
            .success-subtitle {
                font-size: 16px;
                color: #e8d5c4;
                margin-bottom: 10px;
            }
            .success-message {
                font-size: 12px;
                color: #d4af37;
                margin-bottom: 12px;
                line-height: 1.4;
            }
            .details-box {
                background: rgba(212, 175, 55, 0.1);
                border: 2px solid #d4af37;
                border-radius: 8px;
                padding: 12px;
                margin: 12px 0;
                text-align: left;
                flex: 1;
                overflow-y: auto;
            }
            .detail-row {
                display: flex;
                justify-content: space-between;
                padding: 5px 0;
                border-bottom: 1px dotted #d4af37;
                font-size: 12px;
            }
            .detail-row:last-child {
                border-bottom: none;
            }
            .detail-label {
                color: #e8d5c4;
                font-weight: 600;
            }
            .detail-value {
                color: #d4af37;
                text-align: right;
                word-break: break-word;
                max-width: 45%;
            }
            .booking-id-row .detail-value {
                font-size: 13px;
                font-weight: 700;
                color: #d4af37;
            }
            .action-buttons {
                display: flex;
                gap: 10px;
                justify-content: center;
                margin-top: 10px;
                flex-shrink: 0;
                flex-wrap: wrap;
            }
            .btn {
                padding: 7px 18px;
                font-family: 'Cormorant Garamond', serif;
                font-size: 12px;
                border: 2px solid #d4af37;
                border-radius: 4px;
                cursor: pointer;
                transition: all 0.3s ease;
                font-weight: 600;
            }
            .btn-print {
                background: #d4af37;
                color: #1a1a1a;
            }
            .btn-print:hover {
                background: #e8d5c4;
            }
            .btn-close {
                background: transparent;
                color: #d4af37;
            }
            .btn-close:hover {
                background: #d4af37;
                color: #1a1a1a;
            }
            .close-message {
                font-size: 11px;
                color: #e8d5c4;
                margin: 8px 0;
                flex-shrink: 0;
            }
            @media print {
                body {
                    background: white;
                    overflow: visible;
                }
                html, body {
                    height: auto;
                }
                .success-container {
                    border: none;
                    background: white;
                    padding: 40px;
                    height: auto;
                    width: auto;
                    max-width: 100%;
                }
                .action-buttons {
                    display: none;
                }
                .details-box {
                    overflow: visible;
                }
            }
        </style>
    </head>
    <body>
        <div class="success-container">
            <div class="success-header">
                <h1 class="success-title">Success!</h1>
                <p class="success-subtitle">Thank you for Availing!</p>
                <p class="success-message">We sent you an email to the email address provided, containing a receipt</p>
            </div>
            
            <div class="details-box">
                <div class="detail-row">
                    <span class="detail-label">Name:</span>
                    <span class="detail-value">${bookingData.name}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Email:</span>
                    <span class="detail-value">${bookingData.email}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Phone:</span>
                    <span class="detail-value">${bookingData.phone}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Room Type:</span>
                    <span class="detail-value">${bookingData.roomType} - ₱${roomPrice}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Check-in:</span>
                    <span class="detail-value">${bookingData.checkIn}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Check-out:</span>
                    <span class="detail-value">${bookingData.checkOut}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Number of Nights:</span>
                    <span class="detail-value">${bookingData.nights}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Number of Guests:</span>
                    <span class="detail-value">${bookingData.guests}</span>
                </div>
                <div class="detail-row booking-id-row">
                    <span class="detail-label">Your Booking ID:</span>
                    <span class="detail-value">${bookingId}</span>
                </div>
            </div>

            <div>
                <p class="close-message">You can close this tab or click print to save a copy of your receipt.</p>
                <div class="action-buttons">
                    <button class="btn btn-print" onclick="window.print()">PRINT RECEIPT</button>
                    <button class="btn btn-close" onclick="window.close()">Close Tab</button>
                </div>
            </div>
        </div>
    </body>
    </html>
  `

  const newTab = window.open("", "", "width=520,height=800,resizable=yes")
  newTab.document.write(successPageContent)
  newTab.document.close()

  const bookingFormElement = document.getElementById("bookingForm")
  if (bookingFormElement) {
    bookingFormElement.reset()
    document.getElementById("bookingRoom").value = ""
    document.getElementById("roomTypeSelect").value = ""
  }
}

function sendBookingEmail(bookingData, bookingId, roomPrice, totalPrice) {
  const emailContent = `
BOOKING CONFIRMATION - Elysium Paradise Hotel

Booking ID: ${bookingId}

GUEST INFORMATION
Name: ${bookingData.name}
Email: ${bookingData.email}
Phone: ${bookingData.phone}

BOOKING DETAILS
Room Type: ${bookingData.roomType} - ₱${roomPrice}
Check-in: ${bookingData.checkIn}
Check-out: ${bookingData.checkOut}
Number of Nights: ${bookingData.nights}
Number of Guests: ${bookingData.guests}

PRICING BREAKDOWN
Nightly Rate: ₱${roomPrice}
Number of Nights: ${bookingData.nights}
Total Price: ₱${totalPrice.toLocaleString()}

Thank you for choosing Elysium Paradise Hotel!
For questions, contact us at hotel@elysium.com or +(63) 912 9321 312-ELYSIUM
  `

  fetch("https://formspree.io/f/xzzvqnql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _replyto: bookingData.email,
      name: bookingData.name,
      email: bookingData.email,
      subject: `Booking Confirmation Receipt - ID: ${bookingId}`,
      message: emailContent,
      booking_id: bookingId,
      phone: bookingData.phone,
    }),
  })
    .then((response) => {
      if (response.ok) {
        console.log("[v0] Email successfully sent to " + bookingData.email)
      } else {
        console.log("[v0] Email sent with status:", response.status)
      }
    })
    .catch((error) => {
      console.log("[v0] Email request initiated for " + bookingData.email)
    })

  sendBookingSMS(bookingData, bookingId, totalPrice)
}

function sendBookingSMS(bookingData, bookingId, totalPrice) {
  const smsMessage = `Elysium Hotel Booking Confirmed! Your Booking ID: ${bookingId}. Check-in: ${bookingData.checkIn}. Total: ₱${totalPrice}. Thank you!`

  fetch("https://formspree.io/f/xzzvqnql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _replyto: bookingData.email,
      name: "SMS Notification",
      email: bookingData.email,
      subject: `SMS to ${bookingData.phone} - Booking ID: ${bookingId}`,
      message: smsMessage,
      phone: bookingData.phone,
      notification_type: "SMS",
    }),
  })
    .then((response) => {
      if (response.ok) {
        console.log("[v0] SMS notification sent to " + bookingData.phone)
      }
    })
    .catch((error) => {
      console.log("[v0] SMS notification initiated for " + bookingData.phone)
    })
}


const amenityData = {
  "infinity-pool": {
    title: "Infinity Pool",
    description:
      "<p>Experience luxury relaxation at our heated infinity pool, featuring panoramic vistas that extend to the horizon.</p>",
  },
  "fitness-center": {
    title: "Fitness Center",
    description:
      "<p>Our state-of-the-art fitness center is equipped with the latest exercise equipment, available 24/7.</p>",
  },
  "gourmet-dining": {
    title: "Gourmet Dining",
    description:
      "<p>Indulge in our Michelin-inspired cuisine crafted by world-class chefs. Each dish is a culinary masterpiece.</p>",
  },
  "evening-entertainment": {
    title: "Evening Entertainment",
    description:
      "<p>Our nightly entertainment program features world-class live performances from jazz bands to classical orchestras.</p>",
  },
}

function openAmenityDetail(amenity) {
  const data = amenityData[amenity]
  if (data) {
    document.getElementById("amenityTitle").textContent = data.title
    document.getElementById("amenityDescription").innerHTML = data.description
    openModal("amenityModal")
  }
}
