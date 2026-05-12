import { Elysia, t } from 'elysia'
import { swagger } from '@elysiajs/swagger'
import { Database } from 'bun:sqlite'

const db = new Database('database.sqlite')
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
  )
`)

const app = new Elysia()
  .use(swagger({
    path: '/docs',
    documentation: {
      info: {
        title: 'User Service',
        version: '1.0.0'
      }
    }
  }))
  .get('/api/users', () => {
    const users = db.prepare('SELECT * FROM users').all()
    return { success: true, data: users }
  })
  .get('/api/users/:id', ({ params: { id } }) => {
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id)
    if (!user) {
      return { success: false, error: 'User not found' }
    }
    return { success: true, data: user }
  })
  .post('/api/users', ({ body }) => {
    try {
      const { name, email } = body
      const stmt = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)')
      const result = stmt.run(name, email)
      
      return {
        success: true,
        data: {
          id: result.lastInsertRowid,
          name,
          email
        }
      }
    } catch (error: any) {
      return {
        success: false,
        error: error.message
      }
    }
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String()
    })
  })

app.listen(3001, () => {
  console.log('👥 User service running on http://localhost:3001')
})