import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
export const runtime="nodejs";
export async function POST(req){
 try{
  const {orderNumber,phone,returnNote}=await req.json();
  const number=String(orderNumber||"").trim(),mobile=String(phone||"").replace(/[^0-9+]/g,"");
  if(!number||mobile.length<10) return NextResponse.json({error:"آرڈر نمبر اور موبائل نمبر درج کریں۔"},{status:400});
  const sql=neon(process.env.DATABASE_URL);
  if(returnNote){
   const rows=await sql`UPDATE orders o SET return_requested=true,return_note=${String(returnNote).slice(0,500)},updated_at=now() FROM customers c WHERE o.customer_id=c.id AND o.order_number=${number} AND c.phone=${mobile} RETURNING o.id`;
   if(!rows.length) return NextResponse.json({error:"آرڈر نہیں ملا۔ معلومات دوبارہ چیک کریں۔"},{status:404});
  }
  const rows=await sql`SELECT o.order_number,o.status,o.quantity,o.unit_price_pkr,o.delivery_city,o.created_at,o.return_requested,o.return_note,p.name AS product_name FROM orders o JOIN customers c ON c.id=o.customer_id LEFT JOIN products p ON p.id=o.product_id WHERE o.order_number=${number} AND c.phone=${mobile} ORDER BY o.id`;
  if(!rows.length) return NextResponse.json({error:"آرڈر نہیں ملا۔ معلومات دوبارہ چیک کریں۔"},{status:404});
  return NextResponse.json({orders:rows});
 }catch{return NextResponse.json({error:"آرڈر کی معلومات دستیاب نہیں۔"},{status:500});}
}
