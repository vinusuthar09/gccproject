function likePost(button) {
    let likesText = button.nextElementSibling;
    let count = parseInt(likesText.innerText);

    count++;
    likesText.innerText = count + " Likes";
}

function addComment(button) {
    let input = button.previousElementSibling;
    let commentText = input.value;

    if (commentText === "") return;

    let ul = button.nextElementSibling;
    let li = document.createElement("li");

    li.innerText = commentText;
    ul.appendChild(li);

    input.value = "";
}