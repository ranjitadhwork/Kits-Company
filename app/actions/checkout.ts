'use server'

import { redirect } from 'next/navigation'
import { stripe } from '@/lib/stripe'
import { getProductBySlug } from '@/lib/products'

export async function createCheckout(slug: string, quantity: number) {
    if (!slug) {
        console.error('Checkout failed: Product slug is missing')
        throw new Error('Product slug is missing')
    }

    const product = await getProductBySlug(slug)
    if (!product) {
        throw new Error('Product not found')
    }

    let checkoutUrl: string | undefined

    try {
        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: product.name,
                            description: product.shortDescription,
                            images: [product.image],
                        },
                        unit_amount: Math.round(product.price * 100), // Stripe expects amounts in cents
                    },
                    quantity: quantity,
                },
            ],
            mode: 'payment',
            success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/cancel`,
        })

        checkoutUrl = session.url ?? undefined

        if (!checkoutUrl) {
            throw new Error('Failed to create checkout session URL')
        }
    } catch (err: any) {
        console.error('Stripe checkout error:', err)
        throw new Error('Failed to prepare checkout')
    }

    // Next.js redirect must be called outside try/catch block
    redirect(checkoutUrl)
}
