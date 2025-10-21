import { GoogleGenerativeAI } from '@google/generative-ai'

const apiKey = import.meta.env.VITE_GEMINI_API_KEY

if (!apiKey) {
  console.warn('Gemini API key not found. Please add VITE_GEMINI_API_KEY to your .env.local file')
}

const genAI = new GoogleGenerativeAI(apiKey || 'dummy-key')

export const gemini = {
  generateOutfits: async (items, preferences = {}) => {
    const { mood, event, season, count = 3 } = preferences

    const prompt = buildOutfitPrompt(items, mood, event, season)

    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

      const result = await model.generateContent(prompt)
      const response = await result.response
      const content = response.text()

      // Parse the AI response
      return parseOutfitResponse(content, items)
    } catch (error) {
      console.error('Gemini error:', error)

      // If API fails, return rule-based suggestions as fallback
      return generateRuleBasedOutfits(items, preferences)
    }
  },

  categorizeItem: async (imageBase64, mimeType = 'image/jpeg') => {
    try {
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

      const prompt = `Analyze this clothing item and provide the following information in JSON format:
{
  "category": "top/bottom/shoes/accessory/outerwear",
  "subcategory": "specific type (e.g., t-shirt, jeans, sneakers)",
  "color": "primary color",
  "colors": ["primary", "secondary"],
  "style": ["style tags like casual, formal, sporty"],
  "occasion": ["suitable occasions like work, party, casual"]
}`

      const imagePart = {
        inlineData: {
          data: imageBase64,
          mimeType: mimeType
        }
      }

      const result = await model.generateContent([prompt, imagePart])
      const response = await result.response
      const content = response.text()

      try {
        // Try to extract JSON from response
        const jsonMatch = content.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0])
        }
        throw new Error('No JSON found in response')
      } catch (parseError) {
        // If JSON parsing fails, return default categorization
        console.warn('Could not parse categorization, using defaults')
        return {
          category: 'top',
          subcategory: 'clothing item',
          color: 'unknown',
          colors: ['unknown'],
          style: ['casual'],
          occasion: ['casual']
        }
      }
    } catch (error) {
      console.error('Categorization error:', error)
      // Return default on error
      return {
        category: 'top',
        subcategory: 'clothing item',
        color: 'unknown',
        colors: ['unknown'],
        style: ['casual'],
        occasion: ['casual']
      }
    }
  }
}

function buildOutfitPrompt(items, mood, event, season) {
  const itemsList = items.map(item =>
    `- ${item.category}: ${item.name || item.subcategory} (${item.color})`
  ).join('\n')

  let prompt = `You are a professional fashion stylist. Given the following clothing items:\n${itemsList}\n\n`

  if (mood) prompt += `Mood: ${mood}\n`
  if (event) prompt += `Event: ${event}\n`
  if (season) prompt += `Season: ${season}\n`

  prompt += `\nPlease suggest 3 complete outfit combinations. For each outfit:
1. List the specific items to wear (use the exact item names from the list above)
2. Explain why these items work well together (color coordination, style, occasion appropriateness)
3. Rate the outfit confidence (0-1)

IMPORTANT: Format your response as a valid JSON array with this exact structure:
[
  {
    "items": ["item name 1", "item name 2", "item name 3"],
    "reasoning": "explanation of why this outfit works",
    "confidence": 0.9
  }
]`

  return prompt
}

function parseOutfitResponse(content, items) {
  try {
    // Try to extract JSON array from the response
    const jsonMatch = content.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      const outfits = JSON.parse(jsonMatch[0])

      // Map item names back to full item objects
      return outfits.map(outfit => ({
        ...outfit,
        items: outfit.items.map(itemName =>
          items.find(item => {
            const name = item.name?.toLowerCase() || ''
            const subcategory = item.subcategory?.toLowerCase() || ''
            const searchName = itemName.toLowerCase()

            return name.includes(searchName) ||
                   searchName.includes(name) ||
                   subcategory.includes(searchName) ||
                   searchName.includes(subcategory)
          })
        ).filter(Boolean)
      })).filter(outfit => outfit.items.length >= 2) // Only return outfits with at least 2 items
    }
  } catch (error) {
    console.error('Failed to parse outfit response:', error)
  }

  // Fallback: return empty array
  return []
}

// Fallback rule-based outfit generator
function generateRuleBasedOutfits(items, preferences) {
  const { mood, season } = preferences

  // Filter items by season if specified
  const seasonalItems = season
    ? items.filter(item => !item.season || item.season === season || item.season === 'all')
    : items

  // Get items by category
  const tops = seasonalItems.filter(i => i.category === 'top')
  const bottoms = seasonalItems.filter(i => i.category === 'bottom')
  const shoes = seasonalItems.filter(i => i.category === 'shoes')

  const outfits = []
  const maxOutfits = Math.min(3, tops.length)

  for (let i = 0; i < maxOutfits; i++) {
    const top = tops[i]
    if (!top) continue

    const matchingBottom = findMatchingItem(top, bottoms)
    const matchingShoes = findMatchingItem(top, shoes)

    if (matchingBottom || matchingShoes) {
      const outfitItems = [top, matchingBottom, matchingShoes].filter(Boolean)

      outfits.push({
        items: outfitItems,
        reasoning: `This ${mood || 'casual'} outfit combines ${top.color} with complementary colors for a balanced look.`,
        confidence: 0.75
      })
    }
  }

  return outfits.length > 0 ? outfits : [{
    items: [tops[0], bottoms[0], shoes[0]].filter(Boolean),
    reasoning: 'A simple outfit combination from your wardrobe.',
    confidence: 0.6
  }]
}

function findMatchingItem(baseItem, items) {
  const baseColor = baseItem.color?.toLowerCase() || ''

  // Define complementary colors
  const complementary = {
    'blue': ['white', 'beige', 'black', 'gray', 'khaki', 'brown'],
    'red': ['black', 'white', 'navy', 'gray', 'beige'],
    'green': ['beige', 'white', 'brown', 'black', 'khaki'],
    'yellow': ['navy', 'gray', 'white', 'black', 'brown'],
    'black': ['white', 'gray', 'red', 'blue', 'any'],
    'white': ['blue', 'black', 'navy', 'gray', 'any'],
    'gray': ['white', 'black', 'blue', 'pink', 'any'],
    'brown': ['beige', 'white', 'cream', 'black'],
    'navy': ['white', 'gray', 'beige', 'brown']
  }

  const goodMatches = complementary[baseColor] || ['black', 'white', 'gray', 'beige']

  // Find matching item
  const match = items.find(item => {
    const itemColor = item.color?.toLowerCase() || ''
    return goodMatches.includes(itemColor) || goodMatches.includes('any')
  })

  return match || items[0]
}

export default gemini
