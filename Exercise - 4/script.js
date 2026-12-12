//DOM Reference

//User details
const userName = $(".username");
const profileLogo = $(".profile-logo");

//book section
const bookContainer = $(".book-container");

//book content
const bookVideo = $(".book-video");
const bookTitle = $(".book-title");
const bookDescription = $(".book-description");

//comments element
const comments = $(".comments");

//recommentations
const recommendations = $(".recommendations");

//Error Section
const errorSection = $(".error");

//Error display
function displayError(){
    bookContainer.hide();
    errorSection.show();
}

//variable for fecting details
//fetching the user details
const userRequest = $.ajax({
    type: "GET",
    url: "https://mockbase.org/mock/2HytlAc1dxAz/user/me",
});

//fetching the book descritpion
const bookRequest = $.ajax({
    type: "GET",
    url: "https://mockbase.org/mock/2HytlAc1dxAz/books/1",
});

//fetching the book comment
const commentRequest = $.ajax({
    type: "GET",
    url: "https://mockbase.org/mock/2HytlAc1dxAz/books/1/comments",
});

//fetching the book recommentation
const recommendationRequest = $.ajax({
    type: "GET",
    url: "https://mockbase.org/mock/2HytlAc1dxAz/books/1/recommentations",
});