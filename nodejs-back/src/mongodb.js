let mongoose = require('mongoose');

let server = process.env.DB_URI

let database = "dbname"

class Database {
  constructor() {
    this._connect()
  }
  
  _connect() {
    mongoose.connect(`${server}/${database}`)
      .then(() => {
        console.log(server, database)
        console.log('Database connection successful')
      })
      .catch(err => {
        console.error('Database connection error', err)
      })
  }
}

module.exports = new Database()
