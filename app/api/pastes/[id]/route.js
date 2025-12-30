import kv from "@/lib/kv";
export async function GET(req,{params}){
  const paste=await kv.get(`paste:${params.id}`);
  if(!paste) return Response.json({error:"Not found"},{status:404});
  paste.views++;
  await kv.set(`paste:${params.id}`,paste);
  return Response.json({content:paste.content,views:paste.views});
}
