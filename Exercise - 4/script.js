//DOM Reference
//Section
const bookSection = $(".book-container");
const errorSection = $(".error-section");
const loadingSection = $(".loading-section");
const headerAndFooter = $("header, footer");

//variable for fetching details
//fetching the user details
const userRequest = $.ajax({
    type: "GET",
    url: "https://www.myjsons.com/v/82835471",
});

//fetching the book description
const bookRequest = $.ajax({
    type: "GET",
    url: "https://www.myjsons.com/v/64c25472"
});

//fetching the book comment
const commentRequest = $.ajax({
    type: "GET",
    url: "https://www.myjsons.com/v/4dea5474",
});

//fetching the book recommendation
const recommendationRequest = $.ajax({
    type: "GET",
    url: "https://www.myjsons.com/v/41a65473",
});

//render user details
function renderUserDetails(userData){
    //User details
    const userName = $(".username");
    const profileLogo = $(".profile-logo");

    userName.text(userData.userName);
    profileLogo.attr("src",userData.profileUrl);
}

//render book details
function renderBookDetails(bookData) {
    //book content
    const bookVideo = $(".book-video");
    const bookTitle = $(".book-title");
    const bookDescription = $(".book-description");


    bookVideo.attr("aria-label",bookData.title);
    const videoSource = $("<source>", {
            src: bookData.videoUrl,
            type: "video/mp4"
        });

    bookVideo.append(videoSource);
    bookTitle.text(bookData.title);
    bookDescription.text(bookData.description);
}

//render comment
function renderCommentDetails(commentData) {
    //comments element
    const comments = $(".comments-section");
    $.each(commentData.comments, (index, element) => { 
         const commentElement = $(`
            <article class="comment-container">
                <img src = "${element.profileUrl}" alt = "${element.name} profile logo">

                <div class = "comment-content">
                    <p class ="comment-content-username">${element.name}</p>
                    <p class = "comment-content-description">${element.comment}</p>
                </div>
            </article>
        `);

        comments.append(commentElement);
    });
}

//render recommendation
function renderRecommendationDetails(recommendationData){
    //recommentations
    const recommendations = $(".recommendations-section");

    $.each(recommendationData.recommendations, function (index, element) { 
        const image = $(`
                <img src="${element}" alt="Book cover ${index + 1}">
            `);
        
        recommendations.append(image);
    });
}

//success state
function successState(){
    bookSection.show();
    headerAndFooter.show();
    errorSection.hide();
    loadingSection.hide();
}

//failuer state
function failureState() {
    bookSection.hide();
    headerAndFooter.hide();
    errorSection.show();   
    loadingSection.hide();
}

//before fetching the data
bookSection.hide();
errorSection.hide();
headerAndFooter.hide();
loadingSection.show();

$.when(
    userRequest,
    bookRequest,
    commentRequest,
    recommendationRequest
).done((userResponse,bookResponse,commentResponse,recommendationResponse) =>{
    const userData = userResponse[0];
    const bookData = bookResponse[0];
    const commentData = commentResponse[0];
    const recommendationData = recommendationResponse[0];

    renderUserDetails(userData);
    renderBookDetails(bookData);
    renderCommentDetails(commentData);
    renderRecommendationDetails(recommendationData);

    successState();
})
.fail((xhr,status,error) => {
    console.log("Object : ",xhr);
    console.log("Api Status : ",status);
    console.log("Api Error : ",error);

    failureState();
});