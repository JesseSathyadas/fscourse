import mongoose from 'mongoose'
import app from './app.js'
import config from './utils/config.js'
if(!config.MONGODB_URI||!config.SECRET){console.error('Set MONGODB_URI and SECRET in .env');process.exit(1)}
try{
 await mongoose.connect(config.MONGODB_URI)
 const server=app.listen(config.PORT,()=>console.log(`Bloglist API listening on ${config.PORT}`))
 const shutdown=()=>server.close(async()=>{await mongoose.connection.close();process.exit(0)})
 process.on('SIGINT',shutdown);process.on('SIGTERM',shutdown)
}catch(e){console.error('Database connection failed:',e.message);process.exit(1)}
