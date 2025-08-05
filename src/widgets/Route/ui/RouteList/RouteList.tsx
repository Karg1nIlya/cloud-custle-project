"use client";

import { useEffect, useRef, useState } from "react";
import { routeItems } from "../../constants/routeItems";
import { RouteItemId } from "../../models/routeItemModels";
import "./routeList.css";
import { Title } from "@/shared/components";

export default function RouteList() {
    const [activeRoute, setActiveRoute] = useState<RouteItemId>(1);
    const [fade, setFade] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, []);

    const changeActiveRoute = (id: RouteItemId) => {
        setFade(true);
        timerRef.current = setTimeout(() => {
            setFade(false);
            setActiveRoute(id);
        }, 300);
    };

    return (
        <div className="route-list">
            <div className="route-list__items">
                {routeItems.map(item => {
                    return (
                        <div
                            className={`route-list__item${activeRoute === item.id ? "--active" : ""}`}
                            onClick={() => changeActiveRoute(item.id)}
                            key={item.id}
                        >
                            <img
                                src={item.img}
                                alt="routeItem"
                                className="route-list__item-img"
                            />
                            <Title
                                text={item.title}
                                size={"md"}
                                className="route-list__item-title"
                            />
                        </div>
                    );
                })}
            </div>
            <div className="route-list__cards">
                {routeItems
                    .find(route => route.id === activeRoute)
                    ?.content.map((card, i) => {
                        return (
                            <div className="route-list__card" key={i}>
                                <div
                                    className={`route-list__card-name ${fade ? "fade-out" : "fade-in"}`}
                                >
                                    {card.name}
                                </div>
                                <div
                                    className={`route-list__card-desc ${fade ? "fade-out" : "fade-in"}`}
                                >
                                    {card.desc}
                                </div>
                            </div>
                        );
                    })}
            </div>
        </div>
    );
}
