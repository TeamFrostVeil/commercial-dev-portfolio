import React from "react";
import StyleGuideSection from "./StyleGuideSection";
import TokenLabel from "./TokenLabel";
import {
    BUTTON_BASE_CLASS,
    BUTTON_PRIMARY_CLASS,
    BUTTON_SECONDARY_CLASS,
} from "@/app/_components/common/buttons/ButtonGeneric";

/** The focus-visible ring ButtonGeneric applies, shown permanently so it can be seen without tabbing. */
export const FOCUS_RING_PREVIEW_CLASS = "ring-2 ring-primary ring-offset-2 ring-offset-page";

interface IButtonSpecimenProps {
    label: string;
    className: string;
    note: string;
}

const ButtonSpecimen: React.FC<IButtonSpecimenProps> = ({label, className, note}) => (
    <li className="flex min-w-0 flex-col items-start gap-3 rounded-lg border border-border/25 bg-surface p-4 sm:p-6">
        <button type="button" className={className}>
            {label}
        </button>
        <p className="text-sm text-muted">{note}</p>
    </li>
);

export const ButtonShowcase: React.FC = () => (
    <StyleGuideSection
        id="buttons"
        title="Buttons"
        description="Buttons use the same classes as the shared ButtonGeneric component, with a 44px minimum height for touch targets and a themed ring on keyboard focus."
    >
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <ButtonSpecimen
                label="Primary"
                className={`${BUTTON_BASE_CLASS} ${BUTTON_PRIMARY_CLASS}`}
                note="Accent background with on-accent text."
            />
            <ButtonSpecimen
                label="Secondary"
                className={`${BUTTON_BASE_CLASS} ${BUTTON_SECONDARY_CLASS}`}
                note="Transparent background with a border."
            />
            <ButtonSpecimen
                label="Focus ring"
                className={`${BUTTON_BASE_CLASS} ${BUTTON_PRIMARY_CLASS} ${FOCUS_RING_PREVIEW_CLASS}`}
                note="The ring shown when a button has keyboard focus."
            />
        </ul>
        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
            <span>Component:</span>
            <TokenLabel>ButtonGeneric</TokenLabel>
        </p>
    </StyleGuideSection>
);

export default ButtonShowcase;
