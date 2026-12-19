import React from "react";
import Image from "next/image";
import {IImageData} from "@/app/_models/user";

interface IProjectImageProps {
    image: IImageData;
}

export const ProjectImage: React.FC<IProjectImageProps> = ({image}) => {
    return (
        <div className="w-full lg:w-2/5 shrink-0">
            <Image
                className="w-full h-auto rounded-md object-cover"
                src={image.image}
                alt={image.alt}
                sizes="(max-width: 1024px) 100vw, 40vw"
            />
        </div>
    );
};

export default ProjectImage;
