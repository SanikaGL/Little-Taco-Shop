function getShopStatus() {
  const now = new Date();
  const day = now.getDay(); //0=Sunday,6=Saturday
  const hour = now.getHours();//to get cuurent hour detail
  
  let isOpen = false;

  if (day >= 0 && day <= 4) {
    isOpen = hour >= 11 && hour < 21;
  } else {
    isOpen = hour >= 11 && hour < 23;
  }

  return isOpen;
}

function updateShopStatus() {
  const statusElements = document.querySelectorAll(".shop-status");

  statusElements.forEach((statusElement) => {
    if (getShopStatus()) {
      statusElement.textContent = "🟢 We are currently OPEN!";
      statusElement.style.color = "green";
      statusElement.style.fontWeight = "bold";
      statusElement.style.backgroundColor = "white"
    } else {
      statusElement.textContent = "🔴 Sorry, we are currently CLOSED.";
      statusElement.style.color = "red";
      statusElement.style.fontWeight = "bold";
      statusElement.style.backgroundColor = "white"
    }
  });
}

updateShopStatus();


