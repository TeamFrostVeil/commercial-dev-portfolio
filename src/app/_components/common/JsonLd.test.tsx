import React from "react";
import {render} from "@testing-library/react";
import JsonLd from "./JsonLd";
import {buildStructuredData} from "@/app/_utilities/structuredData";

const getScript = () => {
    const {container} = render(<JsonLd/>);
    return container.querySelector('script[type="application/ld+json"]');
};

describe("JsonLd", () => {
    it("Given_TheComponent_When_Rendered_Then_AJsonLdScriptIsPresent", () => {
        expect(getScript()).not.toBeNull();
    });

    it("Given_TheComponent_When_Rendered_Then_TheScriptParsesToTheStructuredData", () => {
        expect(JSON.parse(getScript()?.innerHTML ?? "")).toEqual(JSON.parse(JSON.stringify(buildStructuredData())));
    });
});
