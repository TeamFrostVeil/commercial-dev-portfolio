import React from "react";
import {render, screen} from "@testing-library/react";
import AvailabilityStatusContainer from "./AvailabilityStatusContainer";
import type {IWorkStatus} from "@/app/_models/user";

const status = (overrides: Partial<IWorkStatus> = {}): IWorkStatus =>
    ({
        contract: false,
        fullTime: false,
        notOpen: false,
        ...overrides,
    }) as IWorkStatus;

describe("AvailabilityStatusContainer", () => {
    it("Given_FullTimeTrue_When_Rendered_Then_ShowsFullTimeCopy", () => {
        render(<AvailabilityStatusContainer availability={status({fullTime: true})}/>);

        expect(screen.getByText("Open to full time work.")).toBeInTheDocument();
    });

    it("Given_ContractTrue_When_Rendered_Then_ShowsContractCopy", () => {
        render(<AvailabilityStatusContainer availability={status({contract: true})}/>);

        expect(screen.getByText("Open to contract work.")).toBeInTheDocument();
    });

    it("Given_NotOpenTrue_When_Rendered_Then_ShowsClosedCopy", () => {
        render(<AvailabilityStatusContainer availability={status({notOpen: true})}/>);

        expect(screen.getByText("Not available for work.")).toBeInTheDocument();
    });
});
