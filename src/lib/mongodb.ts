import { MongoClient } from "mongodb";

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: MongoClient;
};

/** MONGODB_URI가 없으면 null을 반환합니다. 연결은 첫 쿼리 때 이루어집니다. */
export function getMongoClient(): MongoClient | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  // 개발 중 핫 리로드로 연결이 계속 늘어나지 않도록 전역에 보관합니다.
  globalForMongo._mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return globalForMongo._mongoClient;
}
