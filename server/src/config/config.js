import dotenv from "dotenv"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

dotenv.config({ path: resolve(dirname(fileURLToPath(import.meta.url)), "../.env") })


function requireVariable(name) {
    if (!process.env[ name ]) {
        throw new Error(`Environment variable ${name} is required`)
    }
    return process.env[ name ]
}

const config = {
    MONGO_URI: requireVariable("MONGO_URI"),
    JWT_SECRET: requireVariable("JWT_SECRET"),
    IMAGEKIT_PRIVATE_KEY: requireVariable("IMAGEKIT_PRIVATE_KEY"),
}

export default config