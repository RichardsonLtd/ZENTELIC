import 'dotenv/config';
import pg from 'pg';
import bcrypt from 'bcryptjs';
import { readFileSync } from 'node:fs';
if(!process.env.DATABASE_URL || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD.length<12)throw Error('Configure DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD');
const db=new pg.Pool({connectionString:process.env.DATABASE_URL});
try{
 await db.query(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
 let result=await db.query('SELECT id FROM tenants LIMIT 1');
 const tenant=result.rows[0]?.id || (await db.query('INSERT INTO tenants(name) VALUES($1) RETURNING id',['CHRONOR Workspace'])).rows[0].id;
 result=await db.query('SELECT id FROM users WHERE email=$1',[process.env.ADMIN_EMAIL.toLowerCase()]);
 if(!result.rowCount)await db.query('INSERT INTO users(tenant_id,email,password_hash,name,role) VALUES($1,$2,$3,$4,$5)',[tenant,process.env.ADMIN_EMAIL.toLowerCase(),await bcrypt.hash(process.env.ADMIN_PASSWORD,12),'Workspace Admin','ADMIN']);
 console.log('Initialized CHRONOR database');
}finally{await db.end()}
