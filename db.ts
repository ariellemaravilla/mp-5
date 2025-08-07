import { Collection, Db, MongoClient } from "mongodb";

const mongoURI = process.env.MONGODB_URI as string;

if (!mongoURI) {
    throw new Error("Error: MONGO_URI not found or undefined");
}


const dbName = "arielle-url-shortener";
export const entryCollection= "entries-collection";

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

async function connect(): Promise<Db> {
    if (!cachedClient) {
        cachedClient = new MongoClient(mongoURI);
        await cachedClient.connect();
        console.log("connected to mongodb!")
    }
    if (!cachedDb) { cachedDb = cachedClient.db(dbName)}
    return cachedDb;
}

export default async function getCollection(
    collectionTitle: string,
): Promise<Collection> {
    if (!cachedDb) { cachedDb = await connect() }
    return cachedDb.collection(collectionTitle);
}