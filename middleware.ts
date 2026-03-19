import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/new-proposal(.*)',
  '/proposals(.*)',
  '/brand-voice(.*)',
  '/settings(.*)',
    '/coach(.*)',
    '/analytics(.*)',
    '/scanner(.*)',
      '/admin(.*)', 
  '/crm(.*)', 
  '/scope-creep(.*)',
'/contract-risk(.*)',
'/job-alert(.*)',
'/autopilot(.*)'



])

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect()
})

export const config = {
  matcher: ['/((?!.*\\..*|_next).*)', '/', '/(api|trpc)(.*)'],
}