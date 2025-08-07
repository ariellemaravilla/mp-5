import getCollection, { entryCollection } from "../db";

export default async function getUrl(alias: string): Promise<string | null> {
    if (!alias) return null;
    const entries = await getCollection(entryCollection);
    const doc = await entries.findOne({ alias });

    if (!doc) return null;
    return doc.url;
}