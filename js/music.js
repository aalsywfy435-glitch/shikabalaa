const music = document.getElementById("bgMusic");

// لما الصفحة تفتح
window.addEventListener("load", () => {
    let musicTime = localStorage.getItem("musicTime");

    if (musicTime) {
        music.currentTime = musicTime;
    }

    music.play();
});

// حفظ وقت الأغنية كل ثانية
setInterval(() => {
    localStorage.setItem("musicTime", music.currentTime);
}, 1000);