import mongoose from 'mongoose'
import 'dotenv/config'
import Person from './models/person.js'

const [name, number] = process.argv.slice(2)
const uri = process.env.MONGODB_URI

if (!uri) {
  console.error('MONGODB_URI is required. Set it in the environment or in .env.')
  process.exitCode = 1
} else if ((name && !number) || (!name && number)) {
  console.error('Usage: node mongo.js [name number]')
  process.exitCode = 1
} else {
  try {
    await mongoose.connect(uri)

    if (name && number) {
      const person = new Person({ name, number })
      await person.save()
      console.log(`Added ${name} number ${number} to phonebook`)
    } else {
      const people = await Person.find({})
      console.log('Phonebook:')
      people.forEach(person => console.log(`${person.name} ${person.number}`))
    }
  } catch (error) {
    console.error('MongoDB operation failed:', error.message)
    process.exitCode = 1
  } finally {
    await mongoose.connection.close()
  }
}
