export interface IRouteItem {
    id: RouteItemId;
    img: string;
    title: string;
    content: IRouteItemContent[];
}

interface IRouteItemContent {
    name: string;
    desc: string;
}

export type RouteItemId = 1 | 2 | 3;
