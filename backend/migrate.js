import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import pkg from 'pg'

const {Pool} = pkg
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config()

const pool = new Pool({
   connectionString: process.env.DATABASE_URL,
   ssl: process.env.DATABASE_URL ? { rejectUnauthorized: false} : false
})

async function runMigration(){
   const client = await pool.connect()
   try {
      console.log('Running database migration...')

      //read schema file
      const schemaPath = path.join(__dirname, 'config', 'schema.sql')
      const schemaSql = fs.readFileSync(schemaPath, 'utf8')

      //execute the schema
      await client.query(schemaSql)
      console.log("database migration completed successfully!")
      console.log("tables created:")
      console.log("-users")
      console.log("-user_preferences")
      console.log("-pantry_items")
      console.log("-recipes!")
      console.log("-recipe-ing!")
      console.log("-recipe-nut!")
      console.log("-meal_plans!")
      console.log("-shopping_list!")
      
   } catch (error) {
      console.error('migration failed:', error.message)
      process.exit(1)
   }finally{
      client.release()
      await pool.end()
   }
}

runMigration()