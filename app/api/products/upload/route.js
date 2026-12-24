import { neon } from "@neondatabase/serverless";
import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
export const runtime="nodejs";
export async function POST(req){
 try{
  const expected=process.env.ADMIN_SETUP_KEY;
  if(!expected) return NextResponse.json({error:"Admin setup is not configured."},{status:503});
  if(req.headers.get("x-admin-key")!==expected) return NextResponse.json({error:"ایڈمن کی درست نہیں ہے۔"},{status:401});
  if(!process.env.DATABASE_URL||!process.env.BLOB_READ_WRITE_TOKEN) return NextResponse.json({error:"Store database or image storage is not configured."},{status:503});
  const form=await req.formData();const name=String(form.get("name")||"").trim();const description=String(form.get("description")||"").trim();const category=String(form.get("category")||"دیگر").trim().slice(0,60);const price=Number(form.get("price_pkr"));const stock=Math.max(0,Math.min(10000,Math.floor(Number(form.get("stock")||10))));const compare=Number(form.get("compare_at_price")||0);const featured=form.get("featured")==="true";const image=form.get("image");
  if(!name||!Number.isFinite(price)||price<0||!image||typeof image==="string"||!image.type?.startsWith("image/")) return NextResponse.json({error:"نام، درست قیمت اور تصویر لازمی ہیں۔"},{status:400});
  if(image.size>8*1024*1024) return NextResponse.json({error:"تصویر 8MB سے کم ہونی چاہیے۔"},{status:400});
  const blob=await put("products/"+Date.now()+"-"+image.name.replace(/[^a-zA-Z0-9._-]/g,"_"),image,{access:"public",addRandomSuffix:true});
  const sql=neon(process.env.DATABASE_URL);
  const rows=await sql`INSERT INTO products (name,description,price_pkr,image_url,status,category,stock,compare_at_price,featured) VALUES (${name},${description},${price},${blob.url},'approved',${category},${stock},${compare>price?compare:null},${featured}) RETURNING id,name,description,price_pkr,image_url,category,stock,compare_at_price,featured,created_at`;
  return NextResponse.json({ok:true,id:rows[0].id,product:rows[0]});
 }catch(e){return NextResponse.json({error:"بیگ اپلوڈ نہیں ہو سکا۔ دوبارہ کوشش کریں۔"},{status:500});}
}
