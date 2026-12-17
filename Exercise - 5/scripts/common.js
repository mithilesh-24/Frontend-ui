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

// alert message close
export function alertContainerCloseFunction(alertContainerClose) {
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
}

export function handleColor(colorContainer,selectedColorButton,colorsProperties) {
    // Add color dynamically in sidebar section
    $.each(colorsProperties, (index,element) => { 
        const colorButton = $(`<button>`);
        colorButton.addClass("color");
        
        colorButton.attr("type", "button");
        colorButton.attr("id", element.colorName);
        colorButton.css("background-color", element.backgroundColor);
        colorButton.attr("aria-label", element.colorName);
    
        colorContainer.append(colorButton);
    });

    // Handle color selection using event delegation
    colorContainer.on('click','.color',(event) => {
        const currentButton = event.target;
    
        if(selectedColorButton === currentButton.id) selectedColorButton = null;
        else selectedColorButton = currentButton.id;
        toggleSelectedButton(selectedColorButton,colorsProperties);
    });
}