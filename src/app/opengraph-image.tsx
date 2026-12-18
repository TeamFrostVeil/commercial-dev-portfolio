import {ogImageAlt, ogImageContentType, ogImageSize, renderOgImage} from "@/app/_utilities/ogImage";

export const alt = ogImageAlt;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function OpengraphImage() {
    return renderOgImage();
}
