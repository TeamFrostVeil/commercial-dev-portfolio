import React from "react";
import {render, screen} from "@testing-library/react";
import AboutMeStandardView from "./AboutMeStandardView";
import SummaryBio from "./Standard/SummaryBio";
import Skills from "./Standard/Skills";
import {IAboutMe} from "@/app/_models/user";

jest.mock("./Standard/SummaryBio");
jest.mock("./Standard/Skills");
jest.mock("next/image", () => {
    const MockedImage = (props: React.ImgHTMLAttributes<HTMLImageElement>) => {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                {...props}
                alt={props.alt || "mocked-alt"}
                width={props.width || "500"}
                height={props.height || "500"}
            />
        );
    };
    MockedImage.displayName = "MockedImage";
    return MockedImage;
});

const PROFILE_IMAGE_PATH = "/path/to/profileImage.jpg";

describe("AboutMeStandardView", () => {
    const aboutMe: IAboutMe = {
        elevator: ["This is a sample bio"],
        profileImage: PROFILE_IMAGE_PATH,
        languages: [],
        tools: [],
    };

    beforeEach(() => {
        jest.clearAllMocks();
        (SummaryBio as jest.Mock).mockImplementation(() => (
            <div>Mocked SummaryBio</div>
        ));
        (Skills as jest.Mock).mockImplementation(() => <div>Mocked Skills</div>);
    });

    test("renders without crashing", () => {
        const {container} = render(
            <AboutMeStandardView aboutMe={aboutMe}/>
        );
        expect(container).toBeInTheDocument();
    });

    test("renders the SummaryBio component with correct props", () => {
        render(<AboutMeStandardView aboutMe={aboutMe}/>);

        expect(SummaryBio).toHaveBeenCalledWith(
            expect.objectContaining({
                elevator: aboutMe.elevator,

            }),
            undefined
        );
    });

    test("renders the Image component with the correct src and alt attributes", () => {
        render(<AboutMeStandardView aboutMe={aboutMe}/>);
        const image = screen.getByAltText("profileImage");
        expect(image).toHaveAttribute(
            "src",
            expect.stringContaining(PROFILE_IMAGE_PATH)
        );
        expect(image).toHaveAttribute("alt", "profileImage");
    });
});