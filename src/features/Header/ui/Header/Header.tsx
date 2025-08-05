"use client";

import Link from "next/link";
import "./header.css";
import { navigationList } from "@/features/Header/constants/navigationList";
import { useEffect, useState } from "react";
import HamburgerMenu from "../HamburgerMenu/HamburgerMenu";
import { Container } from "@/shared/components";

export default function Header() {
    const [hamburgerVisible, setHamburgerVisible] = useState(false);

    useEffect(() => {
        let prevScrollPos = window.scrollY;
        window.onscroll = function () {
            const currentScrollPos = window.scrollY;
            const headerElem = document.querySelector(".header") as HTMLElement;
            const height = headerElem.scrollHeight;
            if (prevScrollPos > currentScrollPos) {
                headerElem.style.top = "0";
            } else {
                headerElem.style.top = `-${height}px`;
            }
            prevScrollPos = currentScrollPos;
        };
    }, []);

    return (
        <header className="header">
            <Container>
                <div className="header__wrapper">
                    <Link href="/">
                        <img
                            className="header__logo"
                            src="/images/logo.svg"
                            alt="logo"
                        />
                    </Link>
                    <nav className="header__nav">
                        {navigationList.map((nav, i) => {
                            return (
                                <Link
                                    className="header__nav-item"
                                    href={`/#${nav.link}`}
                                    key={i}
                                >
                                    {nav.label}
                                </Link>
                            );
                        })}
                    </nav>
                    <button
                        className="header__hamburger-btn"
                        type="button"
                        onClick={() => setHamburgerVisible(!hamburgerVisible)}
                    >
                        <img src="/images/hamburger.svg" alt="hamburger" />
                    </button>
                </div>
            </Container>
            <div className="header__hamburger">
                {hamburgerVisible && (
                    <span
                        className="header__hamburger-substrate"
                        onClick={() => setHamburgerVisible(false)}
                    />
                )}
                <HamburgerMenu
                    visible={hamburgerVisible}
                    onClose={() => setHamburgerVisible(false)}
                />
            </div>
        </header>
    );
}
