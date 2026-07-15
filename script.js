// Getting the elements
const addItemInput = document.getElementById("addItemInput")
const addItemButton = document.getElementById("addItemButton")
const itemContainer = document.getElementById("itemContainer")


// Create a item on click in button
addItemButton.addEventListener("click", (eventLog) => {
    createItemInContainer(addItemInput.value)
})

// Remove the item list when the button is clicked.
itemContainer.addEventListener("click", (event) => {
    const buttonClicked = event.target.closest("button");

    if (buttonClicked && buttonClicked.id === "removeItem") {
        const liFather = buttonClicked.closest("li");
        
        if (liFather) {
            liFather.remove();

        }
    }
});

function createItemInContainer(paragraphText){
    // Create the elements
    const listItem = document.createElement("li")
    const itemCheckBox = document.createElement("input")
    const itemParagraph = document.createElement("p")
    const removeItemButton = document.createElement("button")
    const trashCanIcon = document.createElement("img")

    // Settings the elements attributes.
    
    listItem.id = "item"
    itemCheckBox.type = "checkbox"
    itemCheckBox.id = "itemCheckBox"
    removeItemButton.id = "removeItem"
    trashCanIcon.setAttribute("src", "assets/trash.svg")

    // Paragraph description
    itemParagraph.textContent = paragraphText 

    // Append trashCanIcon to button element.
    removeItemButton.appendChild(trashCanIcon)

    // Append Elements to list and then to itemContainer
    listItem.appendChild(itemCheckBox)
    listItem.appendChild(itemParagraph)
    listItem.appendChild(removeItemButton)
    itemContainer.appendChild(listItem)

}

