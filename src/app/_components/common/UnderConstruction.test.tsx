import React from "react";
import {render} from "@testing-library/react";
import UnderConstruction from "./UnderConstruction";

describe("UnderConstruction Tests", () => {
    test("renders element", () => {


        const {getByText} = render(<UnderConstruction/>);

        const element = getByText("Under Construction. Come Back Soon!!");
        expect(element).toBeInTheDocument();
    });
});
