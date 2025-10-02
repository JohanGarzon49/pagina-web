const bcrypt = require('bcryptjs')
let users = []

module.exports = {
  seedDemo: function(){
    if (users.length) return
    const pass = bcrypt.hashSync('demo1234', 10)
    users.push({ id:1, email:'user@skins.local', passwordHash: pass })
    console.log('Usuario demo creado: user@skins.local / demo1234')
  },
  findByEmail: function(email){
    return users.find(u => u.email === email)
  }
}
