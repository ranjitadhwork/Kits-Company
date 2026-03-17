import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Button } from '@/components/ui/button'
import { CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

export default function SuccessPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen pt-24 flex items-center justify-center">
        <div className="max-w-md w-full px-6 text-center space-y-6">
          <div className="flex justify-center">
            <CheckCircle2 className="w-20 h-20 text-green-500 animate-in zoom-in duration-500" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Order Confirmed!
          </h1>
          <p className="text-lg text-gray-400">
            Thank you for your purchase. Your pasta kit will be on its way soon!
            Check your email for order details.
          </p>
          <div className="pt-8">
            <Button asChild size="lg" className="w-full bg-orange-600 hover:bg-orange-700">
              <Link href="/shop">Continue Shopping</Link>
            </Button>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
