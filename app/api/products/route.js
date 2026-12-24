import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export const revalidate=0;
export const fetchCache="force-no-store";
export async function GET(){
 try {
  if(!process.env.DATABASE_URL) return NextResponse.json([]);
  const sql=neon(process.env.DATABASE_URL);
  const rows=await sql`SELECT id,name,description,price_pkr,image_url,category,stock,compare_at_price,featured FROM products WHERE status='approved' AND stock > 0 ORDER BY featured DESC,created_at DESC`;
  return NextResponse.json(rows,{headers:{"Cache-Control":"no-store, max-age=0, must-revalidate","Pragma":"no-cache","Expires":"0"}});
 } catch { return NextResponse.json({error:"Products unavailable"},{status:500}); }
}
