//  Array of fruits
 let fruits = ["Apple", "Banana", "Cherry"];
// Function to display all fruits
  function showFruits() {
    document.getElementById("output").innerText = "Fruits: " + fruits.join(", ");
  }
// Function to add a new fruit
  function addFruit() {
    let newFruit = prompt("Enter a new fruit to add:");
    if (newFruit) {
      fruits.push(newFruit);
      showFruits();
    }
  }
// Function to remove the last fruit
  function removeLastFruit() {
    if (fruits.length > 0) {
      fruits.pop();
      showFruits();
    } else {
      document.getElementById("output").innerText = "No fruits left in the list.";
    }
}