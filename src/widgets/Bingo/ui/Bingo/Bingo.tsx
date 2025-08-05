import { Title } from "@/shared/components";
import "./bingo.css";
import { bingoCards } from "../../constants/bingoCards";
import BingoCard from "../BingoCard/BingoCard";

export default function Bingo() {
    return (
        <div id="bingo" className="bingo">
            <Title
                text={
                    <>
                        Открой все карточки
                        <p />и собери свое бинго
                    </>
                }
                size={"lg"}
                className="bingo__title"
            />
            <div className="bingo__cards">
                {bingoCards.map(card => {
                    return (
                        <BingoCard
                            title={card.title}
                            img={card.img}
                            text={card.text}
                            key={card.id}
                        />
                    );
                })}
            </div>
        </div>
    );
}
