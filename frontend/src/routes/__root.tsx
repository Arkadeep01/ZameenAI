import { createRootRoute, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootLayout,
  errorComponent: RouteError,
})

function RootLayout() {
  return (
    <div className="min-h-screen w-full min-w-0">
      <Outlet />
    </div>
  )
}

function RouteError() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6">
      <div className="max-w-lg text-center bg-white rounded-xl border border-slate-200 shadow-xl p-8">
        <h1 className="text-2xl font-bold text-slate-900 mb-4">Something went wrong</h1>
        <p className="text-slate-600 mb-6">
          An unexpected error occurred while rendering this page. Please try refreshing or navigate back to the home page.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-blue-700 hover:bg-blue-600 text-white rounded font-semibold"
        >
          Refresh Page
        </button>
      </div>
    </div>
  )
}
