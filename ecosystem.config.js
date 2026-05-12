// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: 'gateway',
      script: 'src/index.ts',
      interpreter: 'bun',
      cwd: './gateway',
      watch: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      error_file: 'logs/gateway-error.log',
      out_file: 'logs/gateway-out.log'
    },
    {
      name: 'user-service',
      script: 'src/index.ts',
      interpreter: 'bun',
      cwd: './user-service',
      watch: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      error_file: 'logs/user-error.log',
      out_file: 'logs/user-out.log'
    },
    {
      name: 'order-service',
      script: 'src/index.ts',
      interpreter: 'bun',
      cwd: './order-service',
      watch: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      error_file: 'logs/order-error.log',
      out_file: 'logs/order-out.log'
    }
  ]
}