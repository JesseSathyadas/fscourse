import mongoose from 'mongoose'
import 'dotenv/config'
import Person from './models/person.js'

// Usage:
//   node mongo.js <database-password>
//   node mongo.js <database-password> <name> <number>
const [password, ...entry] = process.argv.slice(2)
let uri = process.env.MONGODB_URI

if (!password) {
  console.error('Usage: node mongo.js <database-password> [name number]')
  process.exit(1)
}

if (!uri) {
  console.error('MONGODB_URI must be set in .env')
  process.exit(1)
}

// Keep credentials out of source control. Set MONGODB_URI in .env with
// the literal placeholder <password> where the database user's password belongs.
if (uri.includes('<password>')) {
  uri = uri.replace('<password>', encodeURIComponent(password))
}

if (entry.length !== 0 && entry.length !== 2) {
  console.error('Provide both a name and number, or neither.')
  process.exit(1)
}

try {
  await mongoose.connect(uri)

  if (entry.length === 2) {
    const [name, number] = entry
    const person = new Person({ name, number })
    await person.save()
    console.log(`added ${name} number ${number} to phonebook`)
  } else {
    const persons = await Person.find({})
    console.log('phonebook:')
    persons.forEach(({ name, number }) => console.log(`${name} ${number}`))
  }
} catch (error) {
  console.error('MongoDB operation failed:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.connection.close()
}
