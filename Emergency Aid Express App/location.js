// Function to get user's live location
function getUserLocation(callback) {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(position) {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      callback(latitude, longitude);
    }, function(error) {
      alert('Unable to retrieve your location.');
    });
  } else {
    alert('Geolocation is not supported by this browser.');
  }
}

// Function to initiate a call
function makeCall(phoneNumber) {
  // Get the live location and initiate the call
  getUserLocation(function(latitude, longitude) {
    const locationUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
    alert(`Calling ${phoneNumber}. Location: ${locationUrl}`);
    
    // Open the phone dialer with the given number
    window.location.href = `tel:${phoneNumber}`;
  });
}

// Function to send a message
function sendMessage(phoneNumber) {
  // Get the live location and send the message
  getUserLocation(function(latitude, longitude) {
    const locationUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
    const messageBody = encodeURIComponent(
      "Emergency alert: Sharing my location. View location: " + locationUrl
    );
    
    // Open the SMS app with the provided phone number and prefilled message
    window.location.href = `sms:${phoneNumber}?body=${messageBody}`;
  });
}

