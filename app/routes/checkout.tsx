import { useEffect } from "react";
import { Form, Link, useActionData, useNavigation } from "react-router";
import { redirect } from "react-router";
import Stripe from "stripe";
import { useCart } from "../cart-context";

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const itemsJson = formData.get("items") as string;

  if (!itemsJson) {
    return { error: "No items in cart" };
  }

  const items = JSON.parse(itemsJson);

  if (!process.env.STRIPE_SECRET_KEY) {
    return { error: "Stripe is not configured. Please connect your Stripe account." };
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    const lineItems = items.map((item: { name: string; price: number; qty: number; scent: string }) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          description: item.scent,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.qty,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${request.headers.get("origin")}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get("origin")}/checkout`,
    });

    return redirect(session.url!);
  } catch (err) {
    if (err instanceof Error) {
      return { error: err.message };
    }
    return { error: "Failed to create checkout session" };
  }
}

export default function Checkout() {
  const { items, total, clear } = useCart();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  useEffect(() => {
    if (actionData && "error" in actionData && actionData.error?.includes("configured")) {
      // Show setup message
    }
  }, [actionData]);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🕯️</span>
          </div>
          <h1 className="text-2xl font-serif text-gray-900 mb-3">Your cart is empty</h1>
          <p className="text-stone-500 mb-8">Add some candles before checking out.</p>
          <Link
            to="/"
            className="inline-block bg-amber-900 text-white px-8 py-3 rounded-full font-medium hover:bg-amber-800 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-white border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <Link to="/" className="text-2xl font-serif text-amber-900">Ember & Wick</Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div>
          <h2 className="text-2xl font-serif text-gray-900 mb-8">Order Summary</h2>
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="space-y-4 mb-6">
              {items.map((item) => (
                <div key={`${item.id}-${item.scent}`} className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{item.name}</h3>
                    <p className="text-sm text-stone-500">{item.scent}</p>
                    <p className="text-sm text-stone-500">Qty: {item.qty}</p>
                  </div>
                  <span className="font-semibold text-gray-900">
                    ${(item.price * item.qty).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Shipping</span>
                <span>{total >= 50 ? "Free" : "$5.99"}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold text-gray-900 pt-2 border-t">
                <span>Total</span>
                <span className="text-amber-900">
                  ${(total + (total >= 50 ? 0 : 5.99)).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-amber-50 rounded-xl">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🔒</span>
              <div>
                <p className="font-medium text-amber-900">Secure Checkout</p>
                <p className="text-sm text-stone-600">Payments processed securely by Stripe</p>
              </div>
            </div>
          </div>
        </div>

        {/* Checkout Form */}
        <div>
          <h2 className="text-2xl font-serif text-gray-900 mb-8">Payment Details</h2>

          {actionData && "error" in actionData && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
              <p className="text-red-700 text-sm">{actionData.error}</p>
            </div>
          )}

          {!process.env.STRIPE_SECRET_KEY && (
            <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="flex items-start gap-3">
                <span className="text-xl">⚠️</span>
                <div>
                  <p className="font-medium text-amber-900">Stripe Not Connected</p>
                  <p className="text-sm text-stone-600 mt-1">
                    Connect your Stripe account to accept real payments. Use test key <code className="bg-amber-100 px-1 rounded">sk_test_...</code> to try it out.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl shadow-sm p-8">
            <Form method="post">
              <input type="hidden" name="items" value={JSON.stringify(items)} />

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Jane Smith"
                    className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Billing Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    placeholder="123 Main Street"
                    className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="New York"
                      className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      ZIP Code
                    </label>
                    <input
                      type="text"
                      name="zip"
                      required
                      placeholder="10001"
                      className="w-full px-4 py-3 border border-stone-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-amber-900 text-white py-4 rounded-xl font-medium hover:bg-amber-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Processing...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                        Pay ${(total + (total >= 50 ? 0 : 5.99)).toFixed(2)}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </Form>

            <div className="mt-6 flex items-center justify-center gap-4 text-stone-400">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9.5 15.5V9c0-1.1.9-2 2-2h1c1.1 0 2 .9 2 2v6.5c0 .8-.7 1.5-1.5 1.5h-2c-.8 0-1.5-.7-1.5-1.5z"/>
                <path d="M5.5 15.5V9c0-1.1.9-2 2-2h1c1.1 0 2 .9 2 2v6.5c0 .8-.7 1.5-1.5 1.5h-2c-.8 0-1.5-.7-1.5-1.5z"/>
                <rect x="3" y="15" width="6" height="3" rx="1"/>
                <rect x="10" y="15" width="6" height="3" rx="1"/>
                <rect x="17" y="15" width="4" height="3" rx="1"/>
              </svg>
              <span className="text-sm">Visa, Mastercard, Amex</span>
            </div>
          </div>

          <p className="text-center text-sm text-stone-500 mt-6">
            By completing your purchase, you agree to our{" "}
            <a href="#" className="text-amber-900 hover:underline">Terms of Service</a>{" "}
            and{" "}
            <a href="#" className="text-amber-900 hover:underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
