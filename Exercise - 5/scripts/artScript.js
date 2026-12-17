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
//DOM REFERENCE

// Header buttons
const deleteButton = $('.delete-button');
const editButton = $('.new-button');

const selectedKey = "selected-art";

// Sidebar
const sideBar = $('.sidebar');
const sideBarCloseButton = $('.sidebar-header-close-button');
const colorContainer = $('.color-container');
const blackScreen = $('.backscreen-overlay');
const editArticle = $('.add-article');

let selectedColorButton = null;

// Sidebar contents
const articleTitle = $('.article-title');
const articleImage = $('.article-img');
const articleContent = $('.article-content');

// Alert section
const alertContainer = $('.alert-container');
const alertContainerHeaderTitle = $('.alert-container-header-title');
const alertContainerClose = $('.alert-container-close');
const alertContainerContent = $('.alert-container-content');
const alertContainerConfirmButton = $('.alert-container-confirm-button');

// article section variables
const color = $('.color');
const articleHeading = $('.article-heading');
const articleDate = $('.article-date');
const articleContentContainer = $('.article-content-container');
const articleSectionContent = $('.article-content');

const deleteAll = "delete";
const leaveSidebar = "leaveSidebar";

const selectedArticle = JSON.parse(localStorage.getItem(selectedKey));

// Display the selected art
display();

// make body visible
displayBody();

// Add color dynamically in sidebar section
$.each(colorsProperties, (index,element) => { 
    const colorButton = $(`<button>`);
    colorButton.addClass("color");
    
    colorButton.attr("type", "button");
    colorButton.attr("id", element.colorName);
    colorButton.css("background-color", element.backgroundColor);
    colorButton.css("aria-label", element.colorName);

    colorContainer.append(colorButton);
});

// Event Listner
editButton.click(() => {
    openSidebar(sideBar,blackScreen);
    setContent();
});

// Handle color selection using event delegation
colorContainer.on('click','.color',(event) => {
    const currentButton = event.target;

    if(selectedColorButton === currentButton.id) selectedColorButton = null;
    else selectedColorButton = currentButton.id;
    toggleSelectedButton(selectedColorButton,colorsProperties);
});

// Handle closing of sidebar using close button
sideBarCloseButton.click(() => {
    if(!contentEdited())
        closeSidebar(sideBar,blackScreen);
    else
        displayAlert(
            alertContainerHeaderTitle,alertContainerContent,alertContainerConfirmButton,alertContainer,
            "CONFIRM EXIT",
            "Are you sure you don't want this art?",
            "EXIT",
            leaveSidebar
        );
});

// Handle closing of sidebar section [anywhere in the screen]
blackScreen.click(() => {
    console.log("bye");
    if(blackScreen.hasClass("article") && !blackScreen.hasClass("alert") && !contentEdited()){
        closeSidebar(sideBar,blackScreen);
    }
    else {
        displayAlert(
            alertContainerHeaderTitle,alertContainerContent,alertContainerConfirmButton,alertContainer,
            "CONFIRM EXIT",
            "Are you sure you don't want this art?",
            "EXIT",
            leaveSidebar
        );
    
    }
});

// Handle delete all art using id
alertContainer.on('click',"#"+deleteAll, () => {
    const articleList = JSON.parse(localStorage.getItem(key));
    let newList = articleList.filter((e) => e.articleId !== selectedArticle.articleId);

    localStorage.setItem(key,JSON.stringify(newList));
    window.location.href = "index.html";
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

// Hndle editing of article
editArticle.click((event) => {
    event.preventDefault();

    if(!contentEdited()) {
        alert("Nothing to change");
        return;
    }

    const title = articleTitle.val() || "";
    const imgUrl = articleImage.val() || "";
    const content = articleContent.val() || "";

    if(title === "" || content === "" || selectedColorButton === null){
        alert("Edited field cannot be empty");
        return;
    }
    
    selectedArticle.articleTitle = title;
    selectedArticle.articleImage = imgUrl;
    selectedArticle.articleContent = content;

    display();
    closeSidebar(sideBar,blackScreen);

    updateArticleList(selectedArticle);
})

// Handle deletion of article card
deleteButton.click(() => {
    blackScreen.addClass("alert");
    displayAlert(
            alertContainerHeaderTitle,alertContainerContent,alertContainerConfirmButton,alertContainer,
            "CONFIRM DELETE",
            "Are you sure you don't want this art?",
            "DELETE",
            deleteAll
        );
})

// Functions
function display() {
    color.css('background-color',selectedArticle.color);
    articleHeading.text(selectedArticle.articleTitle);
    articleDate.text(selectedArticle.articleDate);
    articleSectionContent.text(selectedArticle.articleContent);

    //check if image exist
    if(selectedArticle.articleImage !== ""){
        const imageElement = $(`
            <img class="article-content-container-image" src="${selectedArticle.articleImage}" alt="${selectedArticle.articleImage} picture">
        `);
        

        articleContentContainer.prepend(imageElement);
    }

}

// setting the selected article
function setContent() {
    articleTitle.val(selectedArticle.articleTitle);
    articleImage.val(selectedArticle.articleImage);
    articleContent.text(selectedArticle.articleContent);

    selectedColorButton = selectedArticle.color;
    toggleSelectedButton(selectedColorButton,colorsProperties);
}

// check the content is edited
function contentEdited() {
    const title = articleTitle.val();
    const imgUrl = articleImage.val() || "";
    const content = articleContent.val();

    if(
        title === selectedArticle.articleTitle &&
        imgUrl === selectedArticle.articleImage &&
        content === selectedArticle.articleContent &&
        selectedColorButton === selectedArticle.color
    )
    return false;

    return true;
}

// Handle displaying of html body
function displayBody() {
    $('body').css("visibility", "visible");
}

// Handle updating of articlelist
function updateArticleList(selectedArticle){
    const articleList = JSON.parse(localStorage.getItem(key));
    const newList = articleList.filter((e) => e.articleId !== selectedArticle.articleId);

    newList.unshift(selectedArticle);
    localStorage.setItem(key,JSON.stringify(newList));
}