import React from "react";
import {render, screen} from "@testing-library/react";
import AvailabilityStatusContainer from "./AvailabilityStatusContainer";
import {siteConfig} from "@/site.config";
import type {IWorkStatus} from "@/app/_models/user";

jest.mock("@/site.config", () => {
    const {siteConfig: actual} = jest.requireActual("@/site.config");
    return {
        siteConfig: {
            ...actual,
            sections: {...actual.sections},
            resume: {...actual.resume},
            copy: {...actual.copy, availability: {...actual.copy.availability}},
            contactForm: {...actual.contactForm},
            navigation: actual.navigation.map((item: object) => ({...item})),
        },
    };
});

const status = (overrides: Partial<IWorkStatus>): IWorkStatus =>
    ({contract: false, fullTime: false, notOpen: false, ...overrides});

describe("AvailabilityStatusContainer config", () => {
    it("Given_CustomFullTimeCopy_When_FullTime_Then_ItIsShown", () => {
        siteConfig.copy.availability.openFullTime = "Taking full time roles.";

        render(<AvailabilityStatusContainer availability={status({fullTime: true})}/>);

        expect(screen.getByText("Taking full time roles.")).toBeInTheDocument();
    });

    it("Given_CustomContractCopy_When_ContractOnly_Then_ItIsShown", () => {
        siteConfig.copy.availability.openContract = "Taking contracts.";

        render(<AvailabilityStatusContainer availability={status({contract: true})}/>);

        expect(screen.getByText("Taking contracts.")).toBeInTheDocument();
    });

    it("Given_CustomClosedCopy_When_NotOpen_Then_ItIsShown", () => {
        siteConfig.copy.availability.closed = "Fully booked.";

        render(<AvailabilityStatusContainer availability={status({notOpen: true})}/>);

        expect(screen.getByText("Fully booked.")).toBeInTheDocument();
    });
});
