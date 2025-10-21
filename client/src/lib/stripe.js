import { loadStripe } from '@stripe/stripe-js'

const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

if (!stripePublicKey) {
  console.warn('Stripe publishable key not found')
}

// Initialize Stripe
let stripePromise
export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(stripePublicKey)
  }
  return stripePromise
}

// Pricing plans
export const pricingPlans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: [
      'Up to 50 wardrobe items',
      '10 AI outfit generations per month',
      'Basic outfit saving',
      'Share up to 5 outfits'
    ],
    limits: {
      maxItems: 50,
      maxGenerations: 10,
      maxShares: 5
    }
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 9.99,
    interval: 'month',
    stripePriceId: 'price_xxx', // Replace with actual Stripe price ID
    features: [
      'Unlimited wardrobe items',
      'Unlimited AI outfit generations',
      'Advanced outfit customization',
      'Unlimited sharing',
      'Priority AI processing',
      'Export wardrobe data',
      'Style analytics'
    ],
    limits: {
      maxItems: Infinity,
      maxGenerations: Infinity,
      maxShares: Infinity
    },
    popular: true
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 19.99,
    interval: 'month',
    stripePriceId: 'price_yyy', // Replace with actual Stripe price ID
    features: [
      'Everything in Pro',
      'Virtual try-on with AI',
      'Personal stylist AI chat',
      'Outfit calendar & planning',
      'Shopping recommendations',
      'Early access to new features',
      'Priority support'
    ],
    limits: {
      maxItems: Infinity,
      maxGenerations: Infinity,
      maxShares: Infinity,
      virtualTryOn: true,
      aiChat: true
    }
  }
]

export const createCheckoutSession = async (priceId, userId) => {
  try {
    // This would normally call your backend API
    const response = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        priceId,
        userId
      })
    })

    const session = await response.json()
    return session
  } catch (error) {
    console.error('Error creating checkout session:', error)
    throw error
  }
}

export const redirectToCheckout = async (sessionId) => {
  const stripe = await getStripe()
  const { error } = await stripe.redirectToCheckout({ sessionId })
  if (error) {
    console.error('Error redirecting to checkout:', error)
    throw error
  }
}

export default getStripe
