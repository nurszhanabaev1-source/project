/*Name this external file gallery.js*/

function upDate(previewPic) {
    /* Change the background image of the #image div to the source of the hovered thumbnail,
       and update its text to the thumbnail's alt text */
    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
    document.getElementById('image').innerHTML = previewPic.alt;
}

function unDo() {
    /* Reset the #image div back to its original state:
       empty background image and default text */
    document.getElementById('image').style.backgroundImage = "url('')";
    document.getElementById('image').innerHTML = "Hover over an image below to display here.";
}