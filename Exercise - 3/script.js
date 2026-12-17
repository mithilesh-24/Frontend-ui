// DOM Reference
// page elements
const landingPage = document.getElementById("landing-page");
const inputPage = document.getElementById("input-page");
const resultPage = document.getElementById("result-page");

// Heading element
const inputPageHeading = document.getElementById("input-heading");

// Button elements
const nextButton = document.getElementById("next");
const backButton = document.getElementById("back");
const calculateButton = document.getElementById("calculate");
const startAgainButton = document.getElementById("start-again");

//input element
const inputBox = document.getElementById("input");

//division container
const shapesContainer = document.getElementById("shape-container");
const resultPageShape = document.getElementById("result-shape");

//p elements
const resultPageName = document.getElementById("result-shape-name");

//result table
const resultTable = document.getElementById("result-table");

//arrays of shapes object
const shapes = [
    {
        name : "circle",
        type: "Circle",
        inputType : "Radius",
        inputVariable : "r",
        areaFormula : "&pi; r<sup>2</sup>",
        perimeterFormula : "2 * &pi; * r",
        area : (r) => Math.PI * r *r,
        perimeter : (r) => Math.PI * 2 * r,
    },
    
    {
        name : "triangle",
        type : "Equilateral Triangle",
        inputType : "Side",
        inputVariable : "s",
        areaFormula : "0.433*s*s",
        perimeterFormula : "3*s",
        area : (s) => 0.433 * s* s,
        perimeter : (s) => 3*s,
    },
    
    {
        name : "square",
        type : "Square",
        inputType : "Side",
        inputVariable : "s",
        areaFormula : "s*s",
        perimeterFormula : "4*s",
        area : (s) => s*s,
        perimeter : (s) => 4*s,
    }
];

//active shape which is selected further events
let selectedShape = null;

//to hide one page and display another page
function togglePage(on, off) {
    on.classList.add("active");
    off.classList.remove("active");
}

//Active shape to show the selected shape
function toogleShape(currentShape) {
    shapes.forEach((e) => {
        const shapeElement = document.getElementById(e.name);
        
        shapeElement.classList.toggle("selected",currentShape === shapeElement.id);
    });
}

//reset all values
function resetAllValue(currentSelectedShape){
    selectedShape = currentSelectedShape;
    toogleShape(selectedShape);
    inputBox.value = "";
}

//render result page
function renderResultPage(inputValue){
    let currentShape = shapes.find(e => e.name === selectedShape);

    resultPageShape.removeAttribute("class");
    resultPageShape.classList.add(currentShape.name);
    resultPageName.innerText = currentShape.type;
    
    resultTable.innerHTML =`
        <tr>
            <td>${currentShape.inputType}</td>
            <td>${currentShape.inputVariable}</td>
            <td>${inputValue} cm</td>
        </tr>
        <tr>
            <td>Area</td>
            <td>${currentShape.areaFormula}</td>
            <td>${currentShape.area(inputValue).toFixed(2)} sq cm</td>
        </tr>
        <tr>
            <td>Perimeter</td>
            <td>${currentShape.perimeterFormula}</td>
            <td>${currentShape.perimeter(inputValue).toFixed(2)} cm</td>
        </tr>
    `
}

//adding the shapes in shapesContainer
shapes.forEach((element) => {
    //create element div and add all required class
    const shape = document.createElement("div");
    shape.classList.add("shape", element.name);
    
    //adding an Id to the element
    shape.id = element.name;

    //add event listener for the shapes
    shape.addEventListener('click', (event) => {
        selectedShape = event.currentTarget.id;
        toogleShape(selectedShape);
    });
    
    //append to the shapecontainer
    shapesContainer.appendChild(shape);
});

// to proceed to next page
nextButton.addEventListener('click',() => {
    if(selectedShape == null){
        window.alert("No shape is selected");
    }
    else {
        togglePage(inputPage,landingPage);

        if(selectedShape === "circle")
            inputPageHeading.innerText = "2. Enter Radius";
        else
            inputPageHeading.innerText = "2. Enter Sides";
    }
});

//back to landing page
backButton.addEventListener('click',() => {
    togglePage(landingPage,inputPage);
    resetAllValue(selectedShape);
});


//calculate the values and display the result page
calculateButton.addEventListener('click',() => {
    
    //validation input
    if(inputBox.value === "") {
        alert("Enter Input");
        return ;
    }

    let number = inputBox.value;

    if(number == 0){
        alert("Enter number greater than 0");
        return;
    }

    if(number < 0){
        alert("Enter Positive input");
        return;
    }

    togglePage(resultPage,inputPage);
    renderResultPage(number);
});

//Moving to landing page and reseting values
startAgainButton.addEventListener('click',() => {
    resetAllValue(null);
    togglePage(landingPage,resultPage);
});