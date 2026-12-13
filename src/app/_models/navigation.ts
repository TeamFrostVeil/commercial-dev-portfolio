import type {StaticImageData} from "next/image";

export interface INavigation {
  label: string;
  path: string;
  image?: StaticImageData | string;
}
