import { useCart } from "../cart-context";
import { Link } from "react-router";
import type { Route } from "./+types/success";

export const meta: Route.MetaFunction = () => [
  { title: "Order Confirmed — Ember & Wick" },
];

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const sessionId = url.searchParams.get("session_id");
  return { sessionId };
}

export default function Success({ loaderData }: Route.ComponentProps) {
  const { clear } = useCart();

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        {/* Check icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#22c55e"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <h1 className="text-3xl font-serif font-bold text-stone-900 mb-3">
          Order confirmed!
        </h1>
        <p className="text-stone-500 leading-relaxed mb-2">
          Thank you for your order. Your candle is being carefully packed
          by hand in our Brooklyn studio.
        </p>
        <p className="text-stone-400 text-sm mb-8">
          You'll receive a confirmation email shortly.
        </p>

        {loaderData.sessionId && (
          <p className="text-stone-300 text-xs font-mono mb-8 break-all">
            Session: {loaderData.sessionId}
          </p>
        )}

        <Link
          to="/"
          onClick={clear}
          className="inline-flex items-center gap-2 bg-stone-900 text-stone-50 px-6 py-3 rounded-full text-sm font-medium hover:bg-stone-700 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to shop
        </Link>
      </div>
    </div>
  );
}
