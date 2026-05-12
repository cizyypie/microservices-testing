// order-service/src/index.ts
import { Elysia, t } from 'elysia'
import { swagger } from '@elysiajs/swagger'
import { Database } from 'bun:sqlite'

const db = new Database('database.sqlite')
db.run(`
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    userId INTEGER NOT NULL,
    amount REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending'
  )
`)

const app = new Elysia()
  .use(swagger({
    path: '/docs',
    documentation: {
      info: {
        title: 'Order Service',
        version: '1.0.0'
      }
    }
  }))
  .get('/api/orders', () => {
    const orders = db.prepare('SELECT * FROM orders').all()
    return { success: true, data: orders }
  })
  .get('/api/orders/:userId', ({ params: { userId } }) => {
    const orders = db.prepare('SELECT * FROM orders WHERE userId = ?').all(userId)
    return { success: true, data: orders }
  })
  .post('/api/orders', async ({ body }) => {
    try {
      const { userId, amount } = body
      
      // Verify user exists before creating order
      const userResponse = await fetch(`http://localhost:3001/api/users/${userId}`)
      if (!userResponse.ok) {
        throw new Error('User not found')
      }
      
      // Insert the order
      db.prepare('INSERT INTO orders (userId, amount, status) VALUES (?, ?, ?)').run(userId, amount, 'pending')
      
      // Fetch the last inserted order
      const lastOrder = db.prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 1').get()
      
      return {
        success: true,
        data: lastOrder
      }
    } catch (error: any) {
      return {
        success: false,
        error: error.message
      }
    }
  }, {
    body: t.Object({
      userId: t.Number(),
      amount: t.Number()
    })
  })

app.listen(3002, () => {
  console.log('🛍️  Order service running on http://localhost:3002')
})