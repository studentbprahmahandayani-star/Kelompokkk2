// Skrip interaktif sederhana untuk mengelola pemutaran media
document.addEventListener("DOMContentLoaded", function () {
    console.log("Aplikasi Belajar PTGM Berhasil Dimuat!");

    // Otomatis menghentikan pemutaran audio lain jika audio baru ditekan
    const allAudios = document.querySelectorAll("audio");
    allAudios.forEach((audio) => {
        audio.addEventListener("play", function () {
            allAudios.forEach((otherAudio) => {
                if (otherAudio !== audio) {
                    otherAudio.pause();
                }
            });
        });
    });

    // Otomatis menghentikan pemutaran video lain jika video baru diputar
    const allVideos = document.querySelectorAll("video");
    allVideos.forEach((video) => {
        video.addEventListener("play", function () {
            allVideos.forEach((otherVideo) => {
                if (otherVideo !== video) {
                    otherVideo.pause();
                }
            });
        });
    });
});