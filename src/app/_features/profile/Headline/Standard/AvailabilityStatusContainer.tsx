import React from "react";
import {IWorkStatus} from "@/app/_models/user";
import {siteConfig} from "@/site.config";

interface IAvailabilityStatusContainerProps {
    availability: IWorkStatus;
}

export const AvailabilityStatusContainer: React.FC<IAvailabilityStatusContainerProps> = ({availability}) => {
    const copy = siteConfig.copy.availability;
    const isOpen = availability.contract || availability.fullTime || !availability.notOpen;

    return (
        <div
            className={`inline-flex items-center gap-2 my-4 px-3 py-1 rounded-full border border-solid text-primary ${
                isOpen
                    ? "bg-emerald-600/10 border-emerald-600/35"
                    : "bg-rose-900/10 border-rose-900/35"
            }`}
        >
            <span
                className={`inline-block w-2 h-2 rounded-full shrink-0 ${
                    isOpen ? "bg-emerald-600" : "bg-rose-900"
                }`}
                aria-hidden="true"
            />
            <p className="text-sm font-medium">
                {isOpen
                    ? availability.fullTime
                        ? copy.openFullTime
                        : copy.openContract
                    : copy.closed}
            </p>
        </div>
    );
};

export default AvailabilityStatusContainer;
