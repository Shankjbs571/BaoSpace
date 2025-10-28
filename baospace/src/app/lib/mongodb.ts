import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;
const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (!globalThis._mongoClientPromise) {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
  globalThis._mongoClientPromise = clientPromise;
} else {
  clientPromise = globalThis._mongoClientPromise;
}

export default clientPromise;
