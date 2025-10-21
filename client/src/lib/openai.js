const apiKey = import.meta.env.VITE_OPENAI_API_KEY

export const openai = {
  generateOutfits: async (items, preferences = {}) => {
    const { mood, event, season, count = 3 } = preferences

    const prompt = buildOutfitPrompt(items, mood, event, season)

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4-turbo-preview',
          messages: [
            {
              role: 'system',
              content: 'You are a professional fashion stylist with expertise in color theory, style matching, and outfit coordination. You help people create amazing outfits from their wardrobe.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 2000
        })
      })

      if (!response.ok) {
        throw new Error('OpenAI API request failed')
      }

      const data = await response.json()
      const content = data.choices[0].message.content

      // Parse the AI response
      return parseOutfitResponse(content, items)
    } catch (error) {
      console.error('OpenAI error:', error)
      throw error
    }
  },

  categorizeItem: async (imageUrl) => {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4-vision-preview',
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: 'Analyze this clothing item and provide: category (top/bottom/shoes/accessory/outerwear), subcategory, primary color, secondary colors if any, style tags, and occasion suitability. Respond in JSON format.'
                },
                {
                  type: 'image_url',
                  image_url: {
                    url: imageUrl
                  }
                }
              ]
            }
          ],
          max_tokens: 500
        })
      })

      if (!response.ok) {
        throw new Error('Image analysis failed')
      }

      const data = await response.json()
      const content = data.choices[0].message.content

      try {
        return JSON.parse(content)
      } catch {
        // If JSON parsing fails, return default categorization
        return {
          category: 'top',
          subcategory: 'unknown',
          color: 'unknown',
          style: ['casual']
        }
      }
    } catch (error) {
      console.error('Categorization error:', error)
      throw error
    }
  }
}

function buildOutfitPrompt(items, mood, event, season) {
  const itemsList = items.map(item =>
    `- ${item.category}: ${item.name || item.subcategory} (${item.color})`
  ).join('\n')

  let prompt = `Given the following clothing items:\n${itemsList}\n\n`

  if (mood) prompt += `Mood: ${mood}\n`
  if (event) prompt += `Event: ${event}\n`
  if (season) prompt += `Season: ${season}\n`

  prompt += `\nPlease suggest 3 complete outfit combinations. For each outfit:
1. List the specific items to wear
2. Explain why these items work well together (color coordination, style, occasion appropriateness)
3. Rate the outfit confidence (0-1)

Format your response as a JSON array with this structure:
[
  {
    "items": [item names],
    "reasoning": "explanation",
    "confidence": 0.9
  }
]`

  return prompt
}

function parseOutfitResponse(content, items) {
  try {
    // Try to extract JSON from the response
    const jsonMatch = content.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      const outfits = JSON.parse(jsonMatch[0])

      // Map item names back to full item objects
      return outfits.map(outfit => ({
        ...outfit,
        items: outfit.items.map(itemName =>
          items.find(item =>
            item.name?.toLowerCase().includes(itemName.toLowerCase()) ||
            itemName.toLowerCase().includes(item.subcategory?.toLowerCase())
          )
        ).filter(Boolean)
      }))
    }
  } catch (error) {
    console.error('Failed to parse outfit response:', error)
  }

  // Fallback: return empty array
  return []
}

export default openai
