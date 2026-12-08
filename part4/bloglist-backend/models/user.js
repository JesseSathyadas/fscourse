import mongoose from 'mongoose'
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, minlength: 3, unique: true, trim: true },
  name: { type: String, required: true },
  passwordHash: { type: String, required: true },
})
userSchema.virtual('blogs', { ref: 'Blog', localField: '_id', foreignField: 'user' })
userSchema.set('toJSON', { virtuals: true, transform: (_doc, obj) => { obj.id = obj._id.toString(); delete obj._id; delete obj.__v; delete obj.passwordHash } })
export default mongoose.model('User', userSchema)
