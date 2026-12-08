import mongoose from 'mongoose'

const personSchema = new mongoose.Schema({
  name: { type: String, required: true, minlength: 3, trim: true },
  number: { type: String, required: true, minlength: 8, trim: true },
})

personSchema.set('toJSON', {
  transform: (_document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

export default mongoose.model('Person', personSchema)
