// Select the form and response message element
const loginForm = document.getElementById("loginForm");
const responseMessage = document.getElementById("responseMessage");

// Add event listener for form submission
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault(); // Prevent form from refreshing the page

  // Get the mobile number from the input field
  const mobile = document.getElementById("mobile").value;

  try {
    // Send the login data to the backend
    const response = await fetch("http://localhost:5000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mobile }),
    });

    // Parse the response
    const result = await response.json();

    if (response.ok) {
      // Login successful: Redirect to dashboard.html
      window.location.href = "dashboard.html";
    } else {
      // Show error message if login fails
      responseMessage.textContent = result.message || "Login failed. Try again.";
      responseMessage.style.color = "red";
    }
  } catch (error) {
    // Handle network or server errors
    responseMessage.textContent = "An error occurred. Please try again later.";
    responseMessage.style.color = "red";
    console.error("Error:", error);
  }
});
