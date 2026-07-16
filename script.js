// Getting the elements
const addItemInput = document.getElementById("addItemInput")
const addItemButton = document.getElementById("addItemButton")
const itemContainer = document.getElementById("itemContainer")
const fatherContainer = document.getElementById("fatherContainer")
// const itemRemoved = document.getElementById("itemRemoved")


// Create a item on click in button
addItemButton.addEventListener("click", (eventLog) => {
    if ( addItemInput.value != "") {
        createItemInContainer(addItemInput.value)
        console.log(addItemInput.value.length)
    } else{
        window.alert("Nenhum item adicionado!")
    }
    
})

// Remove the item list when the button is clicked.
itemContainer.addEventListener("click", (event) => {
    const buttonClicked = event.target.closest("button");

    if (buttonClicked && buttonClicked.id === "removeItem") {
        const liFather = buttonClicked.closest("li");
        
        if (liFather) {
            liFather.remove()
            createWarningPop()
            removeWarningByTime()
        }
    }
});

fatherContainer.addEventListener("click", (eventFather) =>{
    const removeWarningPopUp = eventFather.target.closest("button")

    if (removeWarningPopUp && removeWarningPopUp.id === "closeWindow") { 
        divToBeRemoved = removeWarningPopUp.closest("div")
        divToBeRemoved.remove()

    }
})

function createWarningPop(){

    const itemRemoved = document.getElementById("itemRemoved")

    // Checks if warningPop already exist before creating a new one

    if (itemRemoved) { 
        // if item removed is true, because already exist, do nothing
        console.log(itemContainer.length)

    } else if (itemContainer.length === 0) { 
        // if the itemContainer not contain any item, there is no reason to create a warning pop up, so do nothing.

    } else { 

        // Create the elements
        const divContainer = document.createElement("div")
        const warningIcon = document.createElement("img")
        const warningText = document.createElement("p")
        const closeWarningIcon = document.createElement("button")


        // Setting the atributes
        divContainer.id = "itemRemoved"
        closeWarningIcon.id = "closeWindow"

        // Setting elements content
        warningIcon.setAttribute("src", "assets/warning-circle-filled.svg")
        warningText.textContent = "Item foi removido da lista!"
        closeWarningIcon.innerText = "X"

        // Appending in container
        divContainer.appendChild(warningIcon)
        divContainer.appendChild(warningText)
        divContainer.appendChild(closeWarningIcon)

        // Appending in main section
        fatherContainer.appendChild(divContainer)
    }
}

function removeWarningByTime(){
    const itemRemoved = document.getElementById("itemRemoved")

    if (itemRemoved) {
            setTimeout(() => {
        itemRemoved.remove();
        }, 3000);
    } 
}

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

