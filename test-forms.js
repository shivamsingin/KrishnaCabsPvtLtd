// Test script to demonstrate mailto functionality
// This shows what the API responses would look like

function testContactForm() {
  const sampleData = {
    firstName: "John",
    lastName: "Doe", 
    email: "john@example.com",
    phone: "1234567890",
    serviceRequired: "Car Rental",
    message: "I need a car for business travel next week"
  };

  const subject = encodeURIComponent(`New Contact Form Submission from ${sampleData.firstName} ${sampleData.lastName}`);
  const body = encodeURIComponent(`
New Contact Form Submission

Name: ${sampleData.firstName} ${sampleData.lastName}
Email: ${sampleData.email}
Phone: ${sampleData.phone}
Service Required: ${sampleData.serviceRequired}
Message: ${sampleData.message}

---
This message was sent from the Krishna Cabs website contact form.
  `);
  
  const mailtoUrl = `mailto:bookings@krishnacabpvtltd.com?subject=${subject}&body=${body}`;
  
  console.log("=== CONTACT FORM TEST ===");
  console.log("Sample Data:", sampleData);
  console.log("Mailto URL:", mailtoUrl);
  console.log("API Response:", {
    success: true,
    message: "Thank you for your message! We will contact you shortly.",
    mailtoUrl: mailtoUrl
  });
  console.log("\n");
}

function testBookingForm() {
  const sampleData = {
    serviceType: "Airport Transfer",
    vehicleType: "Sedan", 
    pickupLocation: "Ahmedabad Airport",
    dropLocation: "Hotel",
    date: "2024-01-15",
    time: "10:00"
  };

  const subject = encodeURIComponent(`New Booking Request - ${sampleData.serviceType}`);
  const body = encodeURIComponent(`
New Booking Request

Service Type: ${sampleData.serviceType}
Vehicle Type: ${sampleData.vehicleType}
Pickup Location: ${sampleData.pickupLocation}
Drop Location: ${sampleData.dropLocation}
Date: ${sampleData.date}
Time: ${sampleData.time}

---
This message was sent from the Krishna Cabs website booking form.
  `);
  
  const mailtoUrl = `mailto:bookings@krishnacabpvtltd.com?subject=${subject}&body=${body}`;
  
  console.log("=== BOOKING FORM TEST ===");
  console.log("Sample Data:", sampleData);
  console.log("Mailto URL:", mailtoUrl);
  console.log("API Response:", {
    success: true,
    message: "Thank you for your booking request! We will contact you shortly with available options.",
    mailtoUrl: mailtoUrl
  });
  console.log("\n");
}

// Run tests
testContactForm();
testBookingForm();

console.log("✅ Form testing complete!");
console.log("📧 All forms now send to: bookings@krishnacabpvtltd.com");
console.log("🔗 Mailto links will open the user's default email client"); 