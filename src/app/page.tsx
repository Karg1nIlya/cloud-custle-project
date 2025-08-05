import { Bingo } from "@/widgets/Bingo";
import { Dam } from "@/widgets/Dam";
import { Questions } from "@/widgets/Questions";
import { Route } from "@/widgets/Route";
import { WhatAwaits } from "@/widgets/WhatAwaits";
import "./homePage.css";

export default function Home() {
    return (
        <main className="home-page">
            <section className="home-page__section">
                <Dam />
            </section>
            <section className="home-page__section">
                <WhatAwaits />
            </section>
            <section className="home-page__section">
                <Route />
            </section>
            <section className="home-page__section">
                <Bingo />
            </section>
            <section className="home-page__section">
                <Questions />
            </section>
        </main>
    );
}
