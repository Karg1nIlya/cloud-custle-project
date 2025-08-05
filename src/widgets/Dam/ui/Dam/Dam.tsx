import { Title } from "@/shared/components";
import "./dam.css";

export default function Dam() {
    return (
        <div id="dam" className="dam">
            <div className="dam__info">
                <Title
                    text={
                        <>
                            Плотинка лесная
                            <p />
                            отборная со вкусом
                            <p />
                            подземного ручейка
                        </>
                    }
                    size={"xl"}
                    className="dam__info-title"
                />
                <div className="dam__info-text">
                    <p className="dam__info-paragraph">
                        Заводская плотина в Екатеринбурге была построена в 1723
                        году из уральской лиственницы, которая не гниет в воде,
                        а со временем лишь каменеет и становится крепче. В
                        создании плотинки принял деятельное участие российский
                        военный инженер В. И. де Геннин.
                    </p>
                    <p className="dam__info-paragraph">
                        С этого места началось всё строительство города.
                        Одновременно стали возводить крепость, защищающую
                        будущий завод от набегов башкир, на чьих землях он и
                        строился.
                    </p>
                </div>
            </div>
        </div>
    );
}
