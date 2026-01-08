document.getElementById("donationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const donation = {
    name: document.getElementById("name").value,
    item: document.getElementById("item").value,
    quantity: document.getElementById("quantity").value,
    location: document.getElementById("location").value
  };

  fetch("http://localhost:3000/donate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(donation)
  })
  .then(response => response.json())
  .then(data => {
    alert(data.message);
    document.getElementById("donationForm").reset();
  })
  .catch(() => {
    alert("Backend not connected");
  });
});