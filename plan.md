## Capstone Plan

Problem: servers are taking orders by hand. Sometimes the chefs can’t read the handwriting, or the wait staff is so busy it takes longer than usual to get the order back to the chef. 

Questions, with a friend’s answers (as if I’m building it for a friend):
* Q: Would you prefer to enter all guests' orders on one screen, or complete one guest at a time? A: Everything on one screen, allowing guests to order in any sequence. 
* Q: How should orders be collected? A: Drinks first, followed by food.

* Q: Should the system allow a guest's order to remain incomplete until they're ready, or should every guest's drink and food selections be required before submitting the order to the kitchen? A: The system should allow orders to remain incomplete. Maybe the table wants to order an appetizer first.

* Q: Should the system allow the server to submit that partial order and then return later to add more items to the same table? A: Yes, this tool should allow ease of use for the wait staff. 

Inputs:
1. Table number (1–20).
2. Number of guests (1–6).
3. Each guest's drink selection.
4. Each guest's appetizer selection (optional).
5. Each guest's entree selection (optional). 
Steps:
1. Collect the table number and number of guests.
2. Collect each guest's available selections, allowing incomplete orders.
3. Loop through the guest records and display the selections in a readable kitchen order. 
Outputs: A kitchen ticket showing the table number, guest numbers, and whatever selections have been submitted.

At least 3 test cases:
Test case 1: Complete order
Normal scenario
* Table: 5
* Guests: 2
* Guest 1: Fountain drink, fries, Lobster roll
* Guest 2: Water, Sampler, Pizza
Expected result: Both guests' complete orders appear correctly on the kitchen ticket.

Test case 2: Incomplete order
Partial order
* Table: 12
* Guests: 3
* Guest 1: Water, no food yet
* Guest 2: Fountain drink, Cheeseburger
* Guest 3: No selections yet
Expected result: The ticket displays available selections without treating blank selections as errors.

Test case 3: Update an existing order
Update scenario
* Table: 12
* Guest 1 previously ordered water.
* Guest 1 now adds a Chicken sandwich.
Expected result: The existing order is updated, and the kitchen ticket displays both water and Chicken sandwich without creating a duplicate guest.

Pseudocode:

    PRINT the table number
    PRINT the number of guests
    
    FOR EACH guest in the guests array
    
      IF the guest has at least one selection
    
        PRINT the guest number
    
        IF the guest has a drink
          PRINT the drink
    
        IF the guest has an appetizer
          PRINT the appetizer
    
        IF the guest has an entree
          PRINT the entree
