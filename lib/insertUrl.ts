//Imports
"use server";
import getCollection, { entryCollection } from "../db";
import getUrl from "./getUrl";
import { UrlInputProps } from "../types";

export default async function insertUrl(entry: UrlInputProps): Promise<string> {
    const { url, alias } = entry;

    // URL Validation
    if (!url || !alias) {
        return "URL or alias is missing"
    }

    // Preventing infinite loops
    if (
        url.startsWith("https://arielle-url-shortener.vercel.app") ||
        url.startsWith("http://localhost:3000")
    ) {
        return "Error: do not use self-referential URLs"
    }

    // checking alias characters
    if (encodeURIComponent(alias) !== alias) {
        return "Error: alias contains invalid characters";
    }

    // checking if URL works
    try {
        const response = await fetch(url);
        if (response.status < 200 || response.status >= 500) {
            return "Error: cannot verify URL";
        }
    } catch {
        console.log("URL fetch failed");
        return "Error: cannot reach provided URL";
    }


    // ----- Inserting into MongoDB -----
    const collection = await getCollection(entryCollection);
    const insertOutput = await collection.insertOne({
        alias,
        url,
        createdAt: new Date(),
    });

    return insertOutput.acknowledged ? "" : "Error while saving"
}