const tableNumberInput = document.getElementById("table-number");
const guestCountInput = document.getElementById("guest-count");
const guestTemplate = document.getElementById("guest-template");
const guestOrdersContainer = document.getElementById("guest-orders-container");
const createOrdersButton = document.getElementById("create-orders-button");
const generateTicketButton = document.getElementById("generate-ticket-button");
const clearButton = document.getElementById("clear-button");
const kitchenTicketContainer = document.getElementById("kitchen-ticket-container");

createOrdersButton.addEventListener("click", function() {
  const guestCount = parseInt(guestCountInput.value, 10);

  guestOrdersContainer.innerHTML = "";

  if (isNaN(guestCount) || guestCount < 1 || guestCount > 6) {
    return;
  }

  for (let i = 0; i < guestCount; i++) {
    const guestClone = guestTemplate.content.cloneNode(true);
    const guestNumber = guestClone.querySelector(".guest-number");
    const drinkSelect = guestClone.querySelector(".drink-select");
    const appetizerSelect = guestClone.querySelector(".appetizer-select");
    const entreeSelect = guestClone.querySelector(".entree-select");

    guestNumber.textContent = `Guest ${i + 1}`;

    guestOrdersContainer.appendChild(guestClone);
  }
});

generateTicketButton.addEventListener("click", function() {
  kitchenTicketContainer.innerHTML = "";
  
  const tableNumber = document.querySelector("#table-number").value;
  const guestSections = guestOrdersContainer.querySelectorAll(".guest-order");
  const guests = [];

  for (const section of guestSections) {
    const guestNumber = section.querySelector(".guest-number").textContent;
    const drink = section.querySelector(".drink-select").selectedOptions[0].textContent;
    const appetizer = section.querySelector(".appetizer-select").selectedOptions[0].textContent;
    const entree = section.querySelector(".entree-select").selectedOptions[0].textContent;

    if (drink === "" && appetizer === "" && entree === "") {
      continue;
    }

    guests.push({
      guestNumber,
      drink,
      appetizer,
      entree
    });
  }

  const ticketHeading = document.createElement("h2");
  ticketHeading.textContent = `Kitchen Ticket - Table ${tableNumber}`;
  kitchenTicketContainer.appendChild(ticketHeading);

  for (const guest of guests) {
    const guestTicket = document.createElement("div");
    
    const guestHeading = document.createElement("h3");
    guestHeading.textContent = guest.guestNumber;
    guestTicket.appendChild(guestHeading);

    const drinkLine = document.createElement("p");
    drinkLine.textContent = guest.drink;
    guestTicket.appendChild(drinkLine);

    const appetizerLine = document.createElement("p");
    appetizerLine.textContent = guest.appetizer;
    guestTicket.appendChild(appetizerLine);

    const entreeLine = document.createElement("p");
    entreeLine.textContent = guest.entree;
    guestTicket.appendChild(entreeLine);

    kitchenTicketContainer.appendChild(guestTicket);
  }
});

clearButton.addEventListener("click", function() {
  tableNumberInput.value = "";
  guestCountInput.value = "";
  guestOrdersContainer.innerHTML = "";
  kitchenTicketContainer.innerHTML = "";
});
