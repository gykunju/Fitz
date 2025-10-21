# API Reference

Complete API documentation for the Fitz fashion fit generator app.

## Base URL

```
Development: http://localhost:3000/api
Production: https://your-domain.com/api
```

## Authentication

All authenticated endpoints require a valid session token from Supabase Auth.

**Headers:**
```
Authorization: Bearer <supabase-access-token>
Content-Type: application/json
```

---

## Endpoints Overview

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/signup` | Create new user | No |
| POST | `/auth/login` | Login user | No |
| POST | `/auth/logout` | Logout user | Yes |
| GET | `/user/profile` | Get user profile | Yes |
| PUT | `/user/profile` | Update user profile | Yes |
| POST | `/user/avatar` | Upload user avatar | Yes |
| GET | `/items` | Get all user items | Yes |
| POST | `/items` | Create new item | Yes |
| GET | `/items/:id` | Get item by ID | Yes |
| PUT | `/items/:id` | Update item | Yes |
| DELETE | `/items/:id` | Delete item | Yes |
| GET | `/outfits` | Get all user outfits | Yes |
| POST | `/outfits` | Create outfit | Yes |
| POST | `/outfits/generate` | Generate AI outfit | Yes |
| GET | `/outfits/:id` | Get outfit by ID | Yes |
| PUT | `/outfits/:id` | Update outfit | Yes |
| DELETE | `/outfits/:id` | Delete outfit | Yes |
| GET | `/favorites` | Get user favorites | Yes |
| POST | `/favorites` | Add to favorites | Yes |
| DELETE | `/favorites/:id` | Remove from favorites | Yes |
| POST | `/share` | Create share link | Yes |
| GET | `/share/:token` | View shared outfit | No |
| POST | `/upload` | Upload image | Yes |

---

## Authentication Endpoints

### Sign Up

**POST** `/api/auth/signup`

Create a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response:** `201 Created`
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe"
  },
  "session": {
    "access_token": "jwt-token",
    "refresh_token": "refresh-token"
  }
}
```

**Errors:**
- `400 Bad Request` - Invalid email or weak password
- `409 Conflict` - Email already exists

### Login

**POST** `/api/auth/login`

Authenticate user and get session.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response:** `200 OK`
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe"
  },
  "session": {
    "access_token": "jwt-token",
    "refresh_token": "refresh-token"
  }
}
```

**Errors:**
- `401 Unauthorized` - Invalid credentials

---

## User Endpoints

### Get User Profile

**GET** `/api/user/profile`

Get current user's profile.

**Response:** `200 OK`
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "name": "John Doe",
  "avatar_url": "https://cloudinary.com/...",
  "body_measurements": {
    "height": 175,
    "weight": 70,
    "body_type": "athletic"
  },
  "preferences": {
    "style": ["casual", "minimalist"],
    "favorite_colors": ["blue", "black", "white"],
    "favorite_brands": ["Uniqlo", "Zara"]
  },
  "created_at": "2024-01-01T00:00:00Z"
}
```

### Update User Profile

**PUT** `/api/user/profile`

Update user profile.

**Request:**
```json
{
  "name": "John Doe",
  "body_measurements": {
    "height": 175,
    "weight": 70
  },
  "preferences": {
    "style": ["casual", "minimalist"]
  }
}
```

**Response:** `200 OK`
```json
{
  "message": "Profile updated successfully",
  "user": { /* updated user object */ }
}
```

### Upload Avatar

**POST** `/api/user/avatar`

Upload user avatar/body photo.

**Request:** `multipart/form-data`
```
file: <image-file>
```

**Response:** `200 OK`
```json
{
  "avatar_url": "https://cloudinary.com/user-avatar.jpg"
}
```

---

## Item Endpoints

### Get All Items

**GET** `/api/items`

Get all clothing items for the authenticated user.

**Query Parameters:**
- `category` (optional): Filter by category (top, bottom, shoes, etc.)
- `season` (optional): Filter by season (spring, summer, fall, winter)
- `color` (optional): Filter by color
- `search` (optional): Search by name
- `sort` (optional): Sort by (created_at, name, times_worn)
- `limit` (optional): Number of items (default: 50)
- `offset` (optional): Pagination offset

**Example:** `/api/items?category=top&season=summer&limit=20`

**Response:** `200 OK`
```json
{
  "items": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "category": "top",
      "subcategory": "t-shirt",
      "name": "Blue Cotton T-Shirt",
      "color": "blue",
      "colors": [
        { "primary": "blue", "secondary": "white" }
      ],
      "brand": "Uniqlo",
      "season": "summer",
      "occasion": ["casual", "everyday"],
      "image_url": "https://cloudinary.com/item.jpg",
      "image_url_processed": "https://cloudinary.com/item-nobg.jpg",
      "thumbnail_url": "https://cloudinary.com/item-thumb.jpg",
      "metadata": {
        "ai_description": "Navy blue cotton crew neck t-shirt",
        "style_tags": ["casual", "minimalist"]
      },
      "times_worn": 12,
      "last_worn": "2024-01-15",
      "purchase_date": "2023-06-01",
      "purchase_price": 19.99,
      "created_at": "2024-01-01T00:00:00Z",
      "updated_at": "2024-01-15T00:00:00Z"
    }
  ],
  "total": 45,
  "limit": 20,
  "offset": 0
}
```

### Create Item

**POST** `/api/items`

Add a new clothing item.

**Request:**
```json
{
  "name": "Blue Cotton T-Shirt",
  "category": "top",
  "subcategory": "t-shirt",
  "color": "blue",
  "brand": "Uniqlo",
  "season": "summer",
  "occasion": ["casual"],
  "image_url": "https://cloudinary.com/item.jpg",
  "purchase_date": "2023-06-01",
  "purchase_price": 19.99
}
```

**Response:** `201 Created`
```json
{
  "item": { /* created item object */ }
}
```

### Get Item by ID

**GET** `/api/items/:id`

Get a specific item.

**Response:** `200 OK`
```json
{
  "item": { /* item object */ }
}
```

**Errors:**
- `404 Not Found` - Item doesn't exist

### Update Item

**PUT** `/api/items/:id`

Update an item.

**Request:**
```json
{
  "name": "Updated Name",
  "times_worn": 13,
  "last_worn": "2024-01-20"
}
```

**Response:** `200 OK`
```json
{
  "message": "Item updated successfully",
  "item": { /* updated item */ }
}
```

### Delete Item

**DELETE** `/api/items/:id`

Delete an item.

**Response:** `200 OK`
```json
{
  "message": "Item deleted successfully"
}
```

---

## Outfit Endpoints

### Get All Outfits

**GET** `/api/outfits`

Get all outfits for the authenticated user.

**Query Parameters:**
- `mood` (optional): Filter by mood
- `event` (optional): Filter by event
- `season` (optional): Filter by season
- `is_favorite` (optional): true/false
- `sort` (optional): created_at, rating, times_worn
- `limit`, `offset`: Pagination

**Response:** `200 OK`
```json
{
  "outfits": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "name": "Casual Friday",
      "mood": "casual",
      "event": "work",
      "season": "spring",
      "weather": {
        "temp_range": "15-22",
        "conditions": "sunny"
      },
      "items": [
        {
          "item_id": "uuid",
          "category": "top",
          "image_url": "https://...",
          "name": "Blue T-Shirt"
        },
        {
          "item_id": "uuid",
          "category": "bottom",
          "image_url": "https://...",
          "name": "Dark Jeans"
        }
      ],
      "ai_generated": true,
      "ai_reasoning": "This outfit combines...",
      "image_url": "https://cloudinary.com/outfit-composite.jpg",
      "is_favorite": true,
      "times_worn": 3,
      "last_worn": "2024-01-15",
      "rating": 5,
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 23
}
```

### Create Outfit

**POST** `/api/outfits`

Manually create an outfit.

**Request:**
```json
{
  "name": "Date Night",
  "mood": "romantic",
  "event": "date",
  "season": "summer",
  "items": [
    { "item_id": "uuid", "category": "top" },
    { "item_id": "uuid", "category": "bottom" },
    { "item_id": "uuid", "category": "shoes" }
  ]
}
```

**Response:** `201 Created`
```json
{
  "outfit": { /* created outfit */ }
}
```

### Generate AI Outfit

**POST** `/api/outfits/generate`

Generate outfit using AI.

**Request:**
```json
{
  "mood": "professional",
  "event": "job interview",
  "season": "winter",
  "weather": {
    "temp": 5,
    "conditions": "cloudy"
  },
  "preferences": {
    "colors": ["navy", "gray"],
    "style": "formal"
  },
  "count": 3
}
```

**Response:** `200 OK`
```json
{
  "outfits": [
    {
      "items": [/* item objects */],
      "reasoning": "This professional outfit...",
      "confidence": 0.92
    },
    {
      "items": [/* item objects */],
      "reasoning": "Alternative option...",
      "confidence": 0.87
    },
    {
      "items": [/* item objects */],
      "reasoning": "More casual alternative...",
      "confidence": 0.81
    }
  ],
  "generation_time": 4.2
}
```

**Errors:**
- `400 Bad Request` - Invalid parameters
- `404 Not Found` - Not enough items in wardrobe
- `429 Too Many Requests` - Rate limit exceeded
- `503 Service Unavailable` - AI service error

### Update Outfit

**PUT** `/api/outfits/:id`

Update an outfit.

**Request:**
```json
{
  "name": "Updated Name",
  "rating": 5,
  "times_worn": 4
}
```

**Response:** `200 OK`
```json
{
  "message": "Outfit updated successfully",
  "outfit": { /* updated outfit */ }
}
```

### Delete Outfit

**DELETE** `/api/outfits/:id`

Delete an outfit.

**Response:** `200 OK`
```json
{
  "message": "Outfit deleted successfully"
}
```

---

## Favorites Endpoints

### Get Favorites

**GET** `/api/favorites`

Get all favorited outfits.

**Response:** `200 OK`
```json
{
  "favorites": [
    {
      "id": "uuid",
      "outfit": { /* full outfit object */ },
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 12
}
```

### Add to Favorites

**POST** `/api/favorites`

Favorite an outfit.

**Request:**
```json
{
  "outfit_id": "uuid"
}
```

**Response:** `201 Created`
```json
{
  "message": "Added to favorites",
  "favorite": { /* favorite object */ }
}
```

### Remove from Favorites

**DELETE** `/api/favorites/:id`

Unfavorite an outfit.

**Response:** `200 OK`
```json
{
  "message": "Removed from favorites"
}
```

---

## Share Endpoints

### Create Share Link

**POST** `/api/share`

Create a shareable link for an outfit.

**Request:**
```json
{
  "outfit_id": "uuid",
  "expires_in": 7
}
```

**Response:** `201 Created`
```json
{
  "share_token": "abc123xyz",
  "share_url": "https://your-app.com/share/abc123xyz",
  "expires_at": "2024-01-08T00:00:00Z"
}
```

### View Shared Outfit

**GET** `/api/share/:token`

View a shared outfit (public endpoint).

**Response:** `200 OK`
```json
{
  "outfit": {
    "name": "Summer Casual",
    "mood": "casual",
    "items": [/* items */],
    "image_url": "https://...",
    "created_at": "2024-01-01T00:00:00Z"
  },
  "creator": {
    "name": "John Doe"
  },
  "view_count": 42
}
```

**Errors:**
- `404 Not Found` - Invalid or expired token

---

## Upload Endpoints

### Upload Image

**POST** `/api/upload`

Upload image to Cloudinary.

**Request:** `multipart/form-data`
```
file: <image-file>
type: "item" | "avatar" | "outfit"
removeBackground: true | false
```

**Response:** `200 OK`
```json
{
  "url": "https://cloudinary.com/image.jpg",
  "url_processed": "https://cloudinary.com/image-nobg.jpg",
  "thumbnail_url": "https://cloudinary.com/image-thumb.jpg",
  "metadata": {
    "width": 1000,
    "height": 1200,
    "format": "jpg",
    "size": 245632
  }
}
```

**Errors:**
- `400 Bad Request` - Invalid file type or size
- `413 Payload Too Large` - File exceeds limit (10MB)

---

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "message": "Human-readable error message",
    "code": "ERROR_CODE",
    "details": { /* additional context */ }
  }
}
```

**Common Error Codes:**
- `UNAUTHORIZED` - 401
- `FORBIDDEN` - 403
- `NOT_FOUND` - 404
- `VALIDATION_ERROR` - 400
- `RATE_LIMIT_EXCEEDED` - 429
- `INTERNAL_ERROR` - 500

---

## Rate Limits

| Endpoint | Limit | Window |
|----------|-------|--------|
| Authentication | 5 requests | 15 minutes |
| AI Generation | 10 requests | 1 hour |
| Upload | 20 requests | 1 hour |
| Other endpoints | 100 requests | 15 minutes |

**Rate Limit Headers:**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

---

## Example Client Usage

### React/Next.js Example

```typescript
// lib/api.ts
const API_BASE = '/api'

export async function getItems() {
  const response = await fetch(`${API_BASE}/items`, {
    headers: {
      'Authorization': `Bearer ${getToken()}`,
    },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch items')
  }

  return response.json()
}

export async function generateOutfit(params: GenerateParams) {
  const response = await fetch(`${API_BASE}/outfits/generate`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${getToken()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message)
  }

  return response.json()
}
```

### Using SWR for Data Fetching

```typescript
import useSWR from 'swr'

const fetcher = (url: string) =>
  fetch(url, {
    headers: { Authorization: `Bearer ${getToken()}` },
  }).then((res) => res.json())

function Wardrobe() {
  const { data, error, isLoading } = useSWR('/api/items', fetcher)

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error loading items</div>

  return (
    <div>
      {data.items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  )
}
```

---

## Webhook Events (Future)

For integrations and automation:

```json
{
  "event": "outfit.generated",
  "data": {
    "outfit_id": "uuid",
    "user_id": "uuid",
    "timestamp": "2024-01-01T00:00:00Z"
  }
}
```

**Events:**
- `user.created`
- `item.created`
- `outfit.created`
- `outfit.generated`
- `outfit.shared`

---

This API provides everything needed for the Fitz fashion fit generator app. Implement these endpoints progressively following the implementation roadmap!
