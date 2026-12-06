const tableNumber = 5;
const guestCount = 3;
const guests = [
  {
    guestNumber: 1,
    drink: "Water",
    appetizer: "",
    entree: "Cheeseburger",
  },
  {
    guestNumber: 2,
    drink: "Coke",
    appetizer: "Fries",
    entree: "",
  },
  {
    guestNumber: 3,
    drink: "",
    appetizer: "",
    entree: "",
  },
];

function tableOrder(tableNumber, guestCount, guests) {
  console.log(`Table number: ${tableNumber}`);
  console.log(`Number of guests: ${guestCount}`);

  for (const guest of guests) {
    if (guest.drink || guest.appetizer || guest.entree) {
      console.log(`Guest #: ${guest.guestNumber}`);
      if (guest.drink) {
        console.log(`Drink: ${guest.drink}`);
      }
      if (guest.appetizer) {
        console.log(`Appetizer: ${guest.appetizer}`);
      }
      if (guest.entree) {
        console.log(`Entree: ${guest.entree}`);
      }
    }
  }
}

tableOrder(tableNumber, guestCount, guests);
