import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Button } from '@/components/ui/button'
import { XCircle } from 'lucide-react'
import Link from 'next/link'

export default function CancelPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen pt-24 flex items-center justify-center">
        <div className="max-w-md w-full px-6 text-center space-y-6">
          <div className="flex justify-center">
            <XCircle className="w-20 h-20 text-red-500" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Checkout Cancelled
          </h1>
          <p className="text-lg text-gray-400">
            Your payment was not processed. If you had any trouble, please reach out to our support.
          </p>
          <div className="pt-8">
            <Button asChild variant="outline" size="lg" className="w-full">
              <Link href="/shop">Back to Shop</Link>
            </Button>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
