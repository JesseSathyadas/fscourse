import mongoose from 'mongoose'
import uniqueValidator from 'mongoose-unique-validator'

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: 3,
    trim: true,
    unique: true,
  },
  number: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: value => /^\d{2,3}-\d+$/.test(value) && value.replace(/\D/g, '').length >= 8,
      message: 'phone number must contain at least 8 digits and use the format 040-123456',
    },
  },
})

personSchema.plugin(uniqueValidator)

personSchema.set('toJSON', {
  transform: (_document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  },
})

export default mongoose.model('Person', personSchema)
