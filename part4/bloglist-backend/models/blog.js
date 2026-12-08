import mongoose from 'mongoose'
const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  url: { type: String, required: true },
  likes: { type: Number, default: 0, min: 0 },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
})
blogSchema.set('toJSON', { transform: (_doc, obj) => { obj.id = obj._id.toString(); delete obj._id; delete obj.__v } })
export default mongoose.model('Blog', blogSchema)
