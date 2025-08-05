"use client";

import { useState } from "react";
import "./questionsItem.css";

interface IProps {
    question: string;
    answer: string;
}

export default function QuestionsItem({ question, answer }: IProps) {
    const [isOpened, setIsOpened] = useState(false);
    return (
        <div className="questions-item">
            <div
                className={`questions-item__question${isOpened ? "--opened" : ""}`}
                onClick={() => setIsOpened(!isOpened)}
            >
                <div className="questions-item__question-text">{question}</div>
                <img
                    src="/images/vector.svg"
                    alt="vector"
                    className="questions-item__question-vector"
                />
            </div>
            {isOpened && <div className="questions-item__answer">{answer}</div>}
        </div>
    );
}
