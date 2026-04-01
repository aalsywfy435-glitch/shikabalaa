const videos = document.querySelectorAll(".video");
const popup = document.getElementById("popup");
const popupVideo = document.getElementById("popupVideo");
const viewElements = document.querySelectorAll(".views span");

videos.forEach((video, index) => {

    video.addEventListener("mouseenter", () => video.play());
    video.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
    });

    video.addEventListener("click", (e) => {
        e.stopPropagation();
        popup.style.display = "flex";
        popupVideo.src = video.querySelector("source").src;
        popupVideo.play();

        // Views
        let key = "view_" + index;
        let count = localStorage.getItem(key) || 0;
        count++;
        localStorage.setItem(key, count);
        viewElements[index].textContent = count;
    });
});

popup.addEventListener("click", () => {
    popup.style.display = "none";
    popupVideo.pause();
});

// Likes once
const likes = document.querySelectorAll(".like");
likes.forEach((btn, index) => {
    const key = "liked_" + index;

    if(localStorage.getItem(key)) btn.style.color = "red";

    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if(!localStorage.getItem(key)){
            let span = btn.querySelector("span");
            span.textContent = parseInt(span.textContent) + 1;
            localStorage.setItem(key, true);
            btn.style.color = "red";
        }
    });
});