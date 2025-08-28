import dayjs from "dayjs";

export function timeStamp(dateTime: string): string {
    return dayjs(dateTime).format("YYYY-MM-DD HH:mm:ss");
}
