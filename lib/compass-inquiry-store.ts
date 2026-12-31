import { del, get, list, put, BlobNotFoundError } from "@vercel/blob";
import { PENDING, type Store } from "./compass-inquiry-outbox";

const CURSOR = "showme-intake/v1/retry-cursor.json";
export function privateStore(token: string) {
  if (!token) throw new Error("dedicated private store required");
  const read: Store["read"] = async <T>(key: string): Promise<T|null> => {
    let b;
    try { b = await get(key,{access:"private", token,useCache:false}); }
    catch (e) { if (e instanceof BlobNotFoundError) return null; throw e; }
    if (!b) return null;
    if (b.statusCode!==200 || !b.stream || b.blob.pathname!==key || b.blob.size>100_000)
      throw new Error("invalid private outbox object");
    return await new Response(b.stream).json() as T;
  };
  const store: Store = {
    read,
    async create(key,value) {
      try {
        const b=await put(key,JSON.stringify(value),{access:"private",token,allowOverwrite:false,addRandomSuffix:false,contentType:"application/json"});
        if(b.pathname!==key) throw new Error("unexpected outbox path");
        return true;
      } catch(e) {
        // Verify presence via consistent private read before classifying an ambiguous result as existing.
        if(await read(key)!==null) return false;
        throw e;
      }
    },
    async remove(key) { await del(key,{token}); },
    async list(cursor) {
      const result=await list({token,prefix:PENDING,limit:5,cursor});
      return {keys:result.blobs.map(b=>b.pathname),cursor:result.hasMore?result.cursor:undefined};
    },
  };
  return {
    store,
    async cursor() { const c=await read<{cursor?:string}>(CURSOR); return typeof c?.cursor==="string"?c.cursor:undefined; },
    async checkpoint(cursor?:string) {
      await put(CURSOR,JSON.stringify({cursor:cursor??null}),{access:"private",token,allowOverwrite:true,addRandomSuffix:false,contentType:"application/json"});
    },
  };
}
