import { ReactNode } from "react";
import "./container.css";

interface IProps {
    children: ReactNode;
}

export default function Container({ children }: IProps) {
    return <div className="container">{children}</div>;
}
