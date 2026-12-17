// Key value for local storage
export const key = "creativeFavorites";

// Colors properties
export const colorsProperties = [
    {
        colorName : "red",
        backgroundColor: "#DC6868"
    },
    {
        colorName : "Orange",
        backgroundColor: "#D29E5A"
    },
    {
        colorName : "green",
        backgroundColor: "#6CD346"
    },
    {
        colorName : "blue",
        backgroundColor: "#5BD79B"
    },
    {
        colorName : "dark-blue",
        backgroundColor: "#563FBE"
    }
];

// Display alert message
export function displayAlert(alertContainerHeaderTitle,
    alertContainerContent,
    alertContainerConfirmButton,
    alertContainer,
    title,content,buttonText,buttonId
) {
    alertContainerHeaderTitle.text(title);
    alertContainerContent.text(content);
    alertContainerConfirmButton.text(buttonText);
    
    //set id for the button
    alertContainerConfirmButton.attr("id", buttonId);
    alertContainer.addClass("active");
}

// Hanlde closing of sidebar
export function closeSidebar(sideBar,blackScreen) {
    sideBar.removeClass("active");
    blackScreen.removeClass("article");
}

// Handle opening of sidebar
export function openSidebar(sideBar,blackScreen) {
    sideBar.addClass("active");
    blackScreen.addClass("article");
}

// Hide and reset the alert message
export function resetAlert(
    alertContainerHeaderTitle,
    alertContainerContent,
    alertContainerConfirmButton,
    alertContainer,
    blackScreen
){
    alertContainerHeaderTitle.text("");
    alertContainerContent.text("");
    alertContainerConfirmButton
        .text("")
        .removeAttr("id");
    
    alertContainer.removeClass("active");
    blackScreen.removeClass("alert");
}

// To select the active color in sidebar
export function toggleSelectedButton(currentButton,colorsProperties) {
    $.each(colorsProperties, function (index, element) {
        const button = $('#' + element.colorName);
        button.toggleClass("color-active",currentButton === element.colorName);
    });
}

// Reset the sidebar
export function resetSidebar(
        sideBar,
        blackScreen,
        alertContainerHeaderTitle,
        alertContainerContent,
        alertContainerConfirmButton,
        alertContainer,
        articleTitle,
        articleImage,
        articleContent
) {
    closeSidebar(sideBar,blackScreen);
    resetAlert(
        alertContainerHeaderTitle,
        alertContainerContent,
        alertContainerConfirmButton,
        alertContainer,
        blackScreen
    );
    
    articleTitle.val("");
    articleImage.val("");
    articleContent.val("");
}