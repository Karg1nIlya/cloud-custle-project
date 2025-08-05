import { Title } from "@/shared/components";
import "./route.css";
import RouteList from "../RouteList/RouteList";

export default function Route() {
    return (
        <div id="route" className="route">
            <Title
                text={
                    <>
                        В первый день вас ждет
                        <p />
                        интересный маршрут
                    </>
                }
                size={"lg"}
                className="route__title"
            />
            <Title
                text="Международный аэропорт Екатеринбурга обслуживает как сам Екатеринбург, так прилежащие к нему районы Свердловской области."
                size={"md"}
                className="route__subtitle"
            />
            <RouteList />
        </div>
    );
}
