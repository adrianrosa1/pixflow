# API Endpoints - PixFlow

## Auth
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
GET /api/auth/me
POST /api/auth/refresh

## Wallet
GET /api/wallet/balance
GET /api/wallet/transactions
POST /api/wallet/withdraw
GET /api/wallet/history

## Transactions
GET /api/transactions
GET /api/transactions/:id
POST /api/transactions/filter

## Subscriptions
GET /api/subscriptions
POST /api/subscriptions/create
PUT /api/subscriptions/:id
DELETE /api/subscriptions/:id

## Widgets
GET /api/widgets
POST /api/widgets/create
PUT /api/widgets/:id
DELETE /api/widgets/:id

## Integrations
GET /api/integrations
POST /api/integrations/connect
GET /api/integrations/:id
DELETE /api/integrations/:id

## Motion Graphics
POST /api/graphics/upload
GET /api/graphics/:id
POST /api/graphics/:id/process
GET /api/graphics/:id/status
GET /api/graphics/:id/download

## Database Models

### User
- id: UUID
- email: string
- password_hash: string
- username: string
- balance: decimal
- created_at: timestamp
- updated_at: timestamp

### Wallet
- id: UUID
- user_id: UUID
- balance: decimal
- pending_balance: decimal
- last_withdrawal: timestamp

### Transaction
- id: UUID
- user_id: UUID
- type: enum (donation, subscription, withdrawal)
- amount: decimal
- status: enum (completed, pending, failed)
- created_at: timestamp

### Widget
- id: UUID
- user_id: UUID
- type: enum (alert, qrcode, meta, marathon, video, music)
- config: json
- created_at: timestamp

### Integration
- id: UUID
- user_id: UUID
- platform: enum (streamelement, streamlabs, twitch, kick)
- api_key: string (encrypted)
- status: enum (active, inactive)
- created_at: timestamp
