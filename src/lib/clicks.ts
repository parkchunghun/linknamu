import { getMongoClient } from "./mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

/** 클릭 수를 1 올립니다. DB가 설정되지 않았으면 false를 반환합니다. */
export async function incrementClick(linkId: string): Promise<boolean> {
  const client = getMongoClient();
  if (!client) return false;

  await client
    .db(process.env.MONGODB_DB || "linknamu")
    .collection<ClickDoc>("clicks")
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
      { upsert: true },
    );
  return true;
}
