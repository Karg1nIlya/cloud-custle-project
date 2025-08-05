"use client";

import { useState } from "react";
import "./bingoCard.css";
import { Title } from "@/shared/components";

interface IProps {
    title: string;
    img: string;
    text: string;
}

export default function BingoCard({ title, img, text }: IProps) {
    const [isOpened, setIsOpened] = useState(false);

    return (
        <div className="bingo-card">
            <div
                className={`bingo-card__inner${isOpened ? "--flipped" : ""}`}
                onClick={() => setIsOpened(!isOpened)}
            >
                <div className="bingo-card__front">
                    <Title
                        className="bingo-card__front-title"
                        size="md"
                        text={title}
                    />
                    <img
                        className="bingo-card__img"
                        src={img}
                        alt="bingoCard"
                    />
                </div>
                <div className="bingo-card__back">
                    <div className="bingo-card__back-text">{text}</div>
                </div>
            </div>
        </div>
    );
}
