import React from "react";

interface ITokenLabelProps {
    children: React.ReactNode;
}

/** Monospace label for a token or class name. Wraps long names instead of overflowing on narrow screens. */
export const TokenLabel: React.FC<ITokenLabelProps> = ({children}) => (
    <code className="inline-block max-w-full break-all rounded-sm bg-page px-1.5 py-0.5 font-mono text-xs text-primary">
        {children}
    </code>
);

export default TokenLabel;
