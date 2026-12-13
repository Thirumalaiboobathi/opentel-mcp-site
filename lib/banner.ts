// Bump the key when the announcement changes so it shows again.
export const BANNER_STORAGE_KEY = "banner-dismissed:npm-25k";

export const BANNER_INIT_SCRIPT = `try{if(localStorage.getItem("${BANNER_STORAGE_KEY}"))document.documentElement.setAttribute("data-banner-dismissed","")}catch(e){}`;
