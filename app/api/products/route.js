import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;
export async function GET(){
  try{
    if(!process.env.DATABASE_URL) return NextResponse.json([]);
    const sql=neon(process.env.DATABASE_URL);
    const rows=await sql`SELECT id,name,description,price_pkr,image_url FROM products WHERE status='approved' ORDER BY created_at DESC`;
    return NextResponse.json(rows, { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } });
  }catch(e){ return NextResponse.json({error:"Products unavailable"},{status:500}); }
}
