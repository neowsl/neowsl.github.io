const WALLPAPERS_BASE_URL = "https://wallpapers.nealwang.dev";
const FALLBACK_IMAGE_URL = "/images/lamppost.png";

export const fetchRandomWallpaperURL = async () => {
    let res: Response;
    try {
        res = await fetch(`${WALLPAPERS_BASE_URL}/wallpapers.json`);
    } catch {
        return FALLBACK_IMAGE_URL;
    }
    if (!res.ok) return FALLBACK_IMAGE_URL;

    const json = await res.json();

    const paths: string[] = json.images;
    const path = paths[Math.floor(Math.random() * paths.length)];

    return `${WALLPAPERS_BASE_URL}/${path}`;
};

export const setHeroWallpaper = async () => {
    const bgURL = await fetchRandomWallpaperURL();
    const hero = document.getElementById("hero");
    if (hero) {
        hero.style.backgroundImage = `url(${bgURL})`;
    }
};
