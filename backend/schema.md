# Firestore Schema Design - Project Michael

## Collections

### 1. `clinics` (Tenants)
- `id`: string (UID)
- `name`: string
- `ownerEmail`: string
- `phone`: string
- `miniSiteConfig`: object
  - `themeColor`: string
  - `logoUrl`: string
  - `heroImageUrl`: string
- `operatingHours`: object
- `subscriptionTier`: string ('free', 'basic', 'pro')

### 2. `customers`
- `id`: string
- `clinicId`: string (reference to clinics)
- `name`: string
- `phone`: string
- `email`: string
- `birthday`: timestamp
- `ltv`: number (Total spend)
- `notes`: string

### 3. `messages`
- `id`: string
- `clinicId`: string
- `customerId`: string
- `text`: string
- `sender`: 'customer' | 'clinic' | 'system'
- `timestamp`: timestamp
- `aiTags`: array
  - `tag`: string
  - `priority`: string
  - `color`: string

### 4. `appointments`
- `id`: string
- `clinicId`: string
- `customerId`: string
- `serviceId`: string
- `startTime`: timestamp
- `endTime`: timestamp
- `status`: 'booked' | 'confirmed' | 'cancelled' | 'completed'

### 5. `products` (Inventory)
- `id`: string
- `clinicId`: string
- `name`: string
- `price`: number
- `stock`: number
- `imageUrl`: string
- `minThreshold`: number
