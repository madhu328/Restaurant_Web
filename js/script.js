function sendBooking() {
    const form = document.getElementById("bookingForm");
    const formData = new FormData(form);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      datetime: formData.get("datetime"),
      people: formData.get("people"),
      orders: formData.get("orders")
    };
  
    fetch("https://your-backend-url.com/api/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
      alert("Booking email sent!");
    })
    .catch(error => {
      console.error("Error:", error);
    });
  }