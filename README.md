# TableReady

TableReady is a restaurant order-taking tool that helps servers collect guest selections and generate an organized kitchen ticket for each table.

## The problem

Taking orders for multiple guests at one table can make it difficult to keep everyone's selections organized. TableReady creates individual guest order sections and combines completed selections into one kitchen ticket.

## How to run it

You need nothing installed.

1. Open the [live page]([your live address, which you add after turning on GitHub Pages]).
2. Enter a table number and the number of guests, then click "Create Guest Orders." Enter each guest's drink, appetizer, and entree selections, then click "Generate Kitchen Ticket" to display the completed order.

Or click "Code", then "Download ZIP", unzip the folder, and open `index.html` in your browser.

## What it looks like when it works

```
Kitchen Ticket - Table [table number]

Guest 1
Water
Nachos
Cheeseburger

Guest 2
Fountain Drink
Fries
Pizza
```

## How I built it

- Written in JavaScript, HTML and CSS, first as a pen on CodePen, then kept here and published with GitHub Pages.
- The data is invented.
- I used an array of guest objects to organize each guest's selections. Guests with no selections are skipped so the kitchen ticket only includes actual orders.
- AI use: My Code Coach helped me plan the project, understand test cases and pseudocode, work with JavaScript functions, DOM elements, templates, arrays, objects, loops, and input validation. I kept suggestions that I could understand and explain, wrote the implementation myself, and rejected features that would make the first version too complicated. When the coach made an assumption about my code that was incorrect, I provided the actual code and adjusted the approach.

## What I would change next

- The ability to update existing orders.
- Allow users to change available menu items. 

## Files

- `index.html`: the page, which loads `style.css` and `script.js`
- `style.css`: styles the page, guest order forms, and kitchen ticket.
- `script.js`: retrieves user selections, validates guest counts, stores guest orders in objects, and generates the kitchen ticket.
- `plan.md`: my capstone plan from the course
