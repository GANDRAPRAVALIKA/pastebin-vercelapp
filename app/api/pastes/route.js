import { v4 as uuid } from "uuid";
import kv from "@/lib/kv";

export async function POST(req){
  const {content}=await req.json();
  if(!content) return Response.json({error:"Empty"}, {status:400});
  const id=uuid();
  await kv.set(`paste:${id}`, {content,views:0});
  return Response.json({url:`${process.env.NEXT_PUBLIC_BASE_URL}/p/${id}`});
}
