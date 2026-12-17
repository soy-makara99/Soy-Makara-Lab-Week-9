// Q1: The script tag in index.html loads js/app.js.
// With defer, the browser runs the code after it reads the HTML.

let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

// Q2 - Move item 3 to the second container
let item3 = container1.children[2];
container2.appendChild(item3);

// Q3 - Remove item 4
let item4 = container2.children[0];
item4.remove();

// Q4 - Add item 10 to the third container
let item10 = document.createElement("div");
item10.className = "item";
item10.textContent = "10";
container3.appendChild(item10);

// Q5 - Change the text color of items in the blue containers
let items = document.querySelectorAll(".containerBlue .item");
for (let item of items) {
  item.style.color = "red";
}
