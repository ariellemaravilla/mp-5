import getUrl from "../../lib/getUrl";
import { redirect } from "next/navigation";

export default async function RedirectPage({ params }: { params: Promise<{alias: string}>; }) {
    const { alias } = await params;
    const url = await getUrl(alias);
    if (url) {
        redirect(url);
    } else {
        redirect("/");
    }
}