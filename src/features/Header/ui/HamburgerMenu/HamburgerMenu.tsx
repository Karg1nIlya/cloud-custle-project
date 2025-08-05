import { useEffect } from "react";
import { navigationList } from "../../constants/navigationList";
import "./hamburgerMenu.css";
import Link from "next/link";

interface IProps {
    visible: boolean;
    onClose: () => void;
}

export default function HamburgerMenu({ visible, onClose }: IProps) {
    useEffect(() => {
        if (visible) {
            document.querySelector("body")!.style.overflow = "hidden";
        } else {
            document.querySelector("body")!.style.overflow = "auto";
        }
    }, [visible]);

    return (
        <div className={`hamburger-menu${visible ? "--opened" : ""}`}>
            <button
                className="hamburger-menu__close-btn"
                type="button"
                onClick={onClose}
            >
                &#x2715;
            </button>
            <nav className="hamburger-menu__nav">
                {navigationList.map((nav, i) => {
                    return (
                        <Link
                            className="hamburger-menu__nav-item"
                            onClick={onClose}
                            href={`/#${nav.link}`}
                            key={i}
                        >
                            {nav.label}
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
