import express from 'express'
import bcrypt from 'bcryptjs'
import User from '../models/user.js'
import Blog from '../models/blog.js'
const router=express.Router()
router.get('/',async(_req,res,next)=>{try{res.json(await User.find({}).populate('blogs'))}catch(e){next(e)}})
router.post('/',async(req,res,next)=>{
 try{
  const {username,name,password}=req.body
  if(!username||!password||username.length<3||password.length<3) return res.status(400).json({error:'username and password must be at least 3 characters'})
  const passwordHash=await bcrypt.hash(password,10)
  const user=await new User({username,name,passwordHash}).save()
  res.status(201).json(user)
 }catch(e){next(e)}
})
export default router
