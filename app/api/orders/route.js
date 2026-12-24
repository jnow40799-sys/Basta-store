import { neon } from "@neondatabase/serverless";
import { NextResponse } from "next/server";
export const runtime="nodejs";
export async function POST(req){
 let sql,customerId=null,changed=[];
 try{
  if(!process.env.DATABASE_URL) return NextResponse.json({error:"Store is temporarily unavailable."},{status:503});
  const body=await req.json();
  const name=String(body.name||"").trim(),phone=String(body.phone||"").replace(/[^0-9+]/g,""),city=String(body.city||"").trim(),address=String(body.address||"").trim();
  const items=Array.isArray(body.items)?body.items:[];
  if(!name||phone.length<10||!city||!address||!items.length||items.length>20) return NextResponse.json({error:"نام، درست فون نمبر، شہر، مکمل پتہ اور مصنوعات منتخب کریں۔"},{status:400});
  const clean=items.map(x=>({product_id:Number(x.id),quantity:Math.max(1,Math.min(20,Math.floor(Number(x.quantity)||1)))}));
  if(clean.some(x=>!Number.isInteger(x.product_id)||x.product_id<1)) return NextResponse.json({error:"Invalid product."},{status:400});
  sql=neon(process.env.DATABASE_URL);
  const checks=await sql`SELECT id,stock FROM products WHERE id = ANY(${clean.map(x=>x.product_id)}::bigint[]) AND status='approved'`;
  if(checks.length!==clean.length||clean.some(x=>!checks.find(p=>Number(p.id)===x.product_id)||Number(checks.find(p=>Number(p.id)===x.product_id).stock)<x.quantity)) return NextResponse.json({error:"کسی پروڈکٹ کا اسٹاک ختم یا ناکافی ہے۔ براہ کرم کارٹ دوبارہ چیک کریں۔"},{status:409});
  const orderNumber="BS-"+Date.now().toString(36).toUpperCase()+"-"+Math.random().toString(36).slice(2,6).toUpperCase();
  const customers=await sql`INSERT INTO customers(name,phone) VALUES(${name},${phone}) RETURNING id`;
  customerId=customers[0].id;
  const inserted=[];
  for(const item of clean){
   const updated=await sql`UPDATE products SET stock=stock-${item.quantity} WHERE id=${item.product_id} AND status='approved' AND stock>=${item.quantity} RETURNING id,price_pkr,name`;
   if(!updated.length) throw new Error("STOCK_CHANGED");
   changed.push(item);
   const p=updated[0];
   const rows=await sql`INSERT INTO orders(customer_id,product_id,quantity,unit_price_pkr,status,customer_note,order_number,delivery_city,delivery_address) VALUES(${customerId},${p.id},${item.quantity},${p.price_pkr},'new','',${orderNumber},${city},${address}) RETURNING id`;
   inserted.push({id:rows[0].id,name:p.name,quantity:item.quantity,price:Number(p.price_pkr)});
  }
  return NextResponse.json({ok:true,orderNumber,items:inserted});
 }catch(e){
  if(sql&&customerId!==null){
   try{for(const item of changed) await sql`UPDATE products SET stock=stock+${item.quantity} WHERE id=${item.product_id}`;await sql`DELETE FROM orders WHERE customer_id=${customerId} AND status='new'`;await sql`DELETE FROM customers WHERE id=${customerId}`;}catch{}
  }
  return NextResponse.json({error:e.message==="STOCK_CHANGED"?"اس پروڈکٹ کا اسٹاک ابھی تبدیل ہوا ہے۔ کارٹ دوبارہ چیک کریں۔":"آرڈر محفوظ نہیں ہو سکا۔ دوبارہ کوشش کریں۔"},{status:e.message==="STOCK_CHANGED"?409:500});
 }
}
export async function GET(req){
 try{
  const key=req.headers.get("x-admin-key");
  if(!process.env.ADMIN_SETUP_KEY||key!==process.env.ADMIN_SETUP_KEY) return NextResponse.json({error:"Unauthorized"},{status:401});
  const sql=neon(process.env.DATABASE_URL);
  const rows=await sql`SELECT o.id,o.order_number,o.quantity,o.unit_price_pkr,o.status,o.delivery_city,o.delivery_address,o.return_requested,o.return_note,o.created_at,c.name AS customer_name,c.phone,p.name AS product_name FROM orders o LEFT JOIN customers c ON c.id=o.customer_id LEFT JOIN products p ON p.id=o.product_id ORDER BY o.created_at DESC LIMIT 200`;
  return NextResponse.json(rows);
 }catch{return NextResponse.json({error:"Orders unavailable"},{status:500});}
}
export async function PATCH(req){
 try{
  if(!process.env.ADMIN_SETUP_KEY||req.headers.get("x-admin-key")!==process.env.ADMIN_SETUP_KEY) return NextResponse.json({error:"Unauthorized"},{status:401});
  const {id,status}=await req.json();const allowed=["new","confirmed","shipped","delivered","cancelled"];
  if(!Number.isInteger(Number(id))||!allowed.includes(status)) return NextResponse.json({error:"Invalid update"},{status:400});
  const sql=neon(process.env.DATABASE_URL);await sql`UPDATE orders SET status=${status},updated_at=now() WHERE id=${Number(id)}`;
  return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:"Update failed"},{status:500});}
}
