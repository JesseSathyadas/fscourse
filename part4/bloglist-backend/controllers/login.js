import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/user.js'
const router=express.Router()
router.post('/',async(req,res,next)=>{
 try{
  const {username,password}=req.body
  const user=await User.findOne({username})
  const valid=user&&await bcrypt.compare(password,user.passwordHash)
  if(!valid) return res.status(401).json({error:'invalid username or password'})
  const token=jwt.sign({username:user.username,id:user._id},process.env.SECRET,{expiresIn:'1h'})
  res.json({token,username:user.username,name:user.name})
 }catch(e){next(e)}
})
export default router
