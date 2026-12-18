import {
    displayAlert,
    closeSidebar,
    openSidebar,
    resetAlert,
    toggleSelectedButton,
    colorsProperties,
    resetSidebar,
    key
} from './common.js';


// DOM Reference
// Header section
const deleteButton = $('.delete-button');
const newButton = $('.new-button');
const navbarButton = $('.navbar-buttons');
const menubar = $('.menubar');

// Sidebar section
const sideBar = $('.sidebar');
const sideBarCloseButton = $('.sidebar-header-close-button');
const colorContainer = $('.color-container');
const blackScreen = $('.backscreen-overlay');
const addArticle = $('.add-article');

// Sidebar contents
const articleTitle = $('.article-title');
const articleImage = $('.article-img');
const articleContent = $('.article-content');

let selectedColorButton = null;

// Article section
const articleContainer = $('.article-container');
const loadButton = $('.load-more');

// Alert section
const alertContainer = $('.alert-container');
const alertContainerHeaderTitle = $('.alert-container-header-title');
const alertContainerClose = $('.alert-container-close');
const alertContainerContent = $('.alert-container-content');
const alertContainerConfirmButton = $('.alert-container-confirm-button');

const deleteAll = "delete";
const leaveSidebar = "leaveSidebar";

// Display solid container
const displaySolid = $('.display-empty');

// Article List
const articleList = JSON.parse(localStorage.getItem(key)) || [];

// display variables for card
const maxDisplayCards = 10;
let displayCardLimit = 0;
let currentCardsCount = 0;

// Display
// Solid if no article or
// All article from local storage
display();

// Event listner
// handle opening of sidebar section
newButton.click(() => {
    openSidebar(sideBar,blackScreen);
    navbarButton.removeClass("active");
});

// Handle color selection using event delegation
    colorContainer.on('click','.color',(event) => {
        const currentButton = event.target;
    
        if(selectedColorButton === currentButton.id) selectedColorButton = null;
        else selectedColorButton = currentButton.id;
        toggleSelectedButton(selectedColorButton,colorsProperties);

        console.log(selectedColorButton);
    });

// Handle closing of sidebar using close button
sideBarCloseButton.click(() => {
    if(containsContent())
        closeSidebar(sideBar,blackScreen);
});

// Handle closing of sidebar section [anywhere in the screen]
blackScreen.click(() => {
    if(blackScreen.hasClass("article") && !blackScreen.hasClass("alert") && containsContent()){
        closeSidebar(sideBar,blackScreen);
    }
});

// Handle adding article to the storage and display it
addArticle.click((event) => {
    event.preventDefault();

    const title = articleTitle.val() || "";
    const imageUrl = articleImage.val() || "";
    const content = articleContent.val() || "";

    console.log(selectedColorButton);
    // If the color is not selected
    if(selectedColorButton == null){
        alert("Select color for Adding new Article");
        return;
    }

    if(title.trim() === "" || content.trim() === "") {
        alert("Empty Article Title or Content is not allowed");
        return;
    }

    const date = new Date();
    const month = date.toLocaleString("en-IN", {month: "short"});
    const day = date.getDate();
    const year = date.getFullYear();
    const currentPeriod = month + " " + day + ", " + year;

    const articleObject = {
        articleId : crypto.randomUUID(),
        articleTitle : title.trim(),
        articleImage : imageUrl.trim(),
        articleContent : content.trim(),
        articleDate : currentPeriod,
        color : selectedColorButton
    };

    articleList.unshift(articleObject);

    const articleElement = displayArticle(articleObject);
    
    
    if(currentCardsCount === displayCardLimit && currentCardsCount !== 0) {
        articleContainer.children().last().remove();
        articleContainer.prepend(articleElement);
        loadButton.show();
    }
    else if(currentCardsCount === 0) {
        insertCards();
    }
    else {
        articleContainer.prepend(articleElement);
        currentCardsCount++;
    }


    console.log("added");
    console.log(currentCardsCount);
    console.log(displayCardLimit);
    
    //store the update article list
    localStorage.setItem(key, JSON.stringify(articleList));

    displaySolid.hide();
    deleteButton.show();
    resetSidebar(
        sideBar,
        blackScreen,
        alertContainerHeaderTitle,
        alertContainerContent,
        alertContainerConfirmButton,
        alertContainer,
        articleTitle,
        articleImage,
        articleContent
    );
});

// Handle save select art and redirect to art.html
articleContainer.on('click',".article-card-link", (event) => {
    const currentTarget = $(event.currentTarget);
    
    const currentElementId = currentTarget.closest('.article-card-link').attr("id");
  
    const selectedArt = articleList.find((e) => e.articleId === currentElementId);
    
    console.log(selectedArt);

    localStorage.setItem("selected-art", JSON.stringify(selectedArt));
});

//Delete all the article
deleteButton.click(() => {
    navbarButton.removeClass(".active");
    displayAlert(
        alertContainerHeaderTitle,alertContainerContent,alertContainerConfirmButton,alertContainer,
        "CONFIRM DELETE",
        "Are you sure you want to delete all arts?",
        "DELETE",
        deleteAll
    );

    blackScreen.addClass("alert");
    navbarButton.removeClass("active");
});

// Handle delete all art using id
alertContainer.on('click',"#"+deleteAll, () => {
    articleList.splice(0, articleList.length);
    localStorage.removeItem(key);
    articleContainer.empty();

    displaySolid.show();
    deleteButton.hide();
    loadButton.hide();
    resetAlert(
        alertContainerHeaderTitle,
        alertContainerContent,
        alertContainerConfirmButton,
        alertContainer,
        blackScreen
    );
    localStorage.removeItem("selected-art");

    currentCardsCount = 0;
    displayCardLimit = 0;
});

// Handle closing of sidebar
alertContainer.on('click',"#"+leaveSidebar, () => {
    resetSidebar(
        sideBar,
        blackScreen,
        alertContainerHeaderTitle,
        alertContainerContent,
        alertContainerConfirmButton,
        alertContainer,
        articleTitle,
        articleImage,
        articleContent
    );
});

// Handle the loading of additional cards
loadButton.click(() => {
    insertCards();
});

// Handle opening of menubar
menubar.click(() => {
    navbarButton.toggleClass("active");
});

// Handle close of alert message
alertContainerClose.click(() => {
    resetAlert(
        alertContainerHeaderTitle,
        alertContainerContent,
        alertContainerConfirmButton,
        alertContainer,
        blackScreen
    );
});


// Functions
// Display article card
function displayArticle(articleObject) {
    const articleElement = $(`
            <a href="art.html" class="article-card-link" id=${articleObject.articleId}>
                <article class="article-card">
                    <h2 class="article-card-heading">${articleObject.articleTitle}</h2>
                    <div class="article-card-container">
                        <p class="article-card-date">${articleObject.articleDate}</p>
                        <div class = "article-card-inner-container">
                            <p class="article-card-content">${articleObject.articleContent}</p>
                        </div>
                    </div>
                </article>
            </a>
        `);
    
    //check if image exist
    if(articleObject.articleImage !== ""){
        const imageElement = $(`
            <img class="article-card-image" src="${articleObject.articleImage}" alt="${articleObject.articleImage} picture">
            `);
            
        articleElement.find(".article-card-inner-container")
        .prepend(imageElement);

        // to add line clam for the card
        articleElement.find('.article-card-content').addClass("img");
    }
    else {
        articleElement.find('.article-card-content').addClass("no-img");

    }

    return articleElement;
}

// Check content Before clossing the sidebar
function containsContent() {
    const title = articleTitle.val() || "";
    const imgUrl = articleImage.val() || "";
    const content = articleContent.val() || "";
    
    if(title.trim() === "" && content.trim() === "" && imgUrl.trim() === "")
        return true;

    displayAlert(
        alertContainerHeaderTitle,alertContainerContent,alertContainerConfirmButton,alertContainer,
        "CONFIRM EXIT",
        "Are you sure you don't want this art?",
        "EXIT",
        leaveSidebar
    );

    return false;
}

// Display article section 
function display() {
    if(articleList.length === 0) {
        displaySolid.show();
        deleteButton.hide();
    }
    else {
        displaySolid.hide();
        deleteButton.show();
    
        insertCards();
    }

    // Handle adding of each color to container
    $.each(colorsProperties, (index,element) => { 
            const colorButton = $(`<button>`);
            colorButton.addClass("color");
            
            colorButton.attr("type", "button");
            colorButton.attr("id", element.colorName);
            colorButton.css("background-color", element.backgroundColor);
            colorButton.attr("aria-label", element.colorName);
        
            colorContainer.append(colorButton);
        });


    $('body').css("visibility", "visible");
}

// Hanlde card insertion limit
function insertCards() {

    displayCardLimit += maxDisplayCards;

    let n = Math.min(displayCardLimit,articleList.length)

    while(currentCardsCount < n) {
        articleContainer.append(displayArticle(articleList[currentCardsCount]));
        currentCardsCount++;
    }

    if(currentCardsCount < articleList.length)
        loadButton.show();
    else
        loadButton.hide();
}