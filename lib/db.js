import { PrismaClient } from "./generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import dotenv from "dotenv"

dotenv.config

const connectionString = `${process.env.DATABASE_URL}`

const adapter = new PrismaPg({connectionString})

const globalForPrisma = globalThis

export const db = globalForPrisma.prisma || new PrismaClient({
    adapter
})

if(process.env.NODE_ENV !== "production") globalForPrisma.prisma = db