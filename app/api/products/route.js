import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(){
 try {
  if(!process.env.DATABASE_URL) return NextResponse.json([]);
  const sql=neon(process.env.DATABASE_URL);
  const rows=await sql`SELECT id,name,description,price_pkr,image_url,category,stock,compare_at_price,featured FROM products WHERE status='approved' AND stock > 0 ORDER BY featured DESC,created_at DESC`;
  return NextResponse.json(rows,{headers:{"Cache-Control":"no-store"}});
 } catch { return NextResponse.json({error:"Products unavailable"},{status:500}); }
}
