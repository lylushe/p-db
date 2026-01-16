const button = document.getElementById("submitbtn");
const titleinput = document.getElementById("titleinput");
const contentinput = document.getElementById("contentinput");
const previewarea = document.getElementById("previewarea");

button.addEventListener("click", function () {
    const title = titleinput.value;
    const content = contentinput.value;
if (title === "" || content === "") {
    alert("タイトルと本文を入力してください");
    return;
}

previewarea.innerHTML +=
"<div class='article'>" +
 "<h3>" + title + "</h3>" +
 "<p>" + content + "</p>";
"</div>";

titleinput.value = "";
contentinput.value = "";

});