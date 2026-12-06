// Only use this when there is a context
import { useContext } from "react";
import { AppContext } from "../App";

export default function titleHelper(title, docTitle=null) {
    const { setTitle } = useContext(AppContext);
    document.title = (docTitle ? docTitle : title) + " | Cat2.Link";
    setTitle(title);
}
// Formats a date (ISO string, Date, or anything Date can parse) as YYYY-MM-DD in local
// time, the value an <input type="date"> expects. Returns "" for an invalid date.
export function toDateInputValue(value) {
    if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
