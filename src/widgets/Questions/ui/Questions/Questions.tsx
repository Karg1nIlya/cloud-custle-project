import { Title } from "@/shared/components";
import "./questions.css";
import { questions } from "../../constants/questions";
import QuestionsItem from "../QuestionsItem/QuestionsItem";

export default function Questions() {
    return (
        <div id="questions" className="questions">
            <Title
                text="Ещё вопросы?"
                size={"lg"}
                className="questions__title"
            />
            <div className="questions__items">
                {questions.map(item => {
                    return (
                        <QuestionsItem
                            question={item.question}
                            answer={item.answer}
                            key={item.id}
                        />
                    );
                })}
            </div>
        </div>
    );
}
