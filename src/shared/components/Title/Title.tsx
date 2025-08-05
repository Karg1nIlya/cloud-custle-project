import { createElement, ReactNode } from "react";
import "./title.css";

type TitleSize = "xs" | "sm" | "md" | "lg" | "xl";

interface IProps {
    size?: TitleSize;
    className?: string;
    text: string | ReactNode;
}

export default function Title({ text, size = "sm", className = "" }: IProps) {
    const mapTagBySize = {
        xs: "h5",
        sm: "h4",
        md: "h3",
        lg: "h2",
        xl: "h1"
    } as const;

    return createElement(
        mapTagBySize[size],
        { className: `title${" " + className}` },
        text
    );
}
