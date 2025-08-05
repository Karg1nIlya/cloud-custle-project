import { Title } from "@/shared/components";
import "./whatAwaits.css";

export default function WhatAwaits() {
    return (
        <section className="what-awaits">
            <Title
                text="Что ждёт за плотинкой"
                size="lg"
                className="what-awaits__title"
            />
            <img
                className="what-awaits__img"
                src="/images/nature.jpg"
                loading="lazy"
                alt="nature"
            />
            <Title
                text="Межгалактические порты и бесконечные просторы вселенной"
                size="md"
                className="what-awaits__subtitle"
            />
        </section>
    );
}
