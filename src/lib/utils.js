export const cacheAudio = (src) => new Promise((resolve, reject) => {
    const audio = new Audio();
    audio.src = src;
    audio.preload = 'auto';
    audio.oncanplaythrough = () => resolve(audio);
    audio.onerror = () => reject(`Failed to load audio: ${src}`);
    audio.load();
});

export const cacheVideo = (src) => new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.src = src;
    video.preload = 'auto';
    video.oncanplaythrough = () => resolve(video);
    video.onerror = () => reject(`Failed to load video: ${src}`);
    video.load();
});

export const cacheTexture = (src) => new Promise((resolve, reject) => {
    const img = new Image();
    img.src = src;
    img.onload = () => resolve(img);
    img.onerror = () => reject(`Failed to load texture: ${src}`);
});

export const percentageFormat = (num) => {
    const percentageSpaced = num.toString().split("").join(" ");
    return percentageSpaced;
};

export const playAudio = (audio) => {
    if (!audio.current.paused) {
        audio.current.pause();
        audio.current.currentTime = 0;
    }

    audio.current.play();
};

export const navigateMenu = (list, current, direction) => {
    const idx = list.indexOf(current);
    return list[(idx + direction + list.length) % list.length];
};

export const getDefaultCostume = (character) =>
    Object.values(character.models)[0];

export const getDefaultAnimation = (character) =>
    Object.values(character.animations.clips)[0];

