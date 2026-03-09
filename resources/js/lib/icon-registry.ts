import {IconType} from "react-icons";
import {GiBirdCage, GiCat, GiRabbit, GiSittingDog, GiTropicalFish,} from "react-icons/gi";

const iconRegistry: Record<string, IconType> = {
    GiSittingDog,
    GiCat,
    GiBirdCage,
    GiTropicalFish,
    GiRabbit,
};

const bgCategoryRegistry: Record<number, `#${string}`> = {
    1: "#E2CF8892",
    2: "#ADE1EF92",
    3: "#BEB9E292",
    4: "#F68BA292",
    5: "#B2EAD392",
};

const borderCategoryRegistry: Record<number, `#${string}`> = {
    1: "#E2CF88",
    2: "#ADE1EF",
    3: "#BEB9E2",
    4: "#F68BA2",
    5: "#B2EAD3",
};

export function getIcon(name: string): IconType | null {
    return iconRegistry[name] ?? null;
}

export function getBgColor(id: number): `#${string}` | null {
    return bgCategoryRegistry[id] ?? null;
}

export function getBorderColor(id: number): `#${string}` | null {
    return borderCategoryRegistry[id] ?? null;
}
