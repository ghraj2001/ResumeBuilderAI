import NextAuth from 'next-auth';
import { getServerAuthOptions } from "@/auth";

// Create and configure handler for auth API endpoints
const createAuthHandler = async (req: Request, context: { params: { nextauth: string[] } }) => {
  const authOptions = await getServerAuthOptions();
  const { handlers } = NextAuth(authOptions);
  
  // Get the appropriate handler based on the HTTP method
  const method = req.method;
  if (method === 'GET') {
    return handlers.GET(req, context);
  } else if (method === 'POST') {
    return handlers.POST(req, context);
  }
  
  // Return 405 Method Not Allowed for other methods
  return new Response(null, { status: 405 });
};

// Export the handler for API routes
export const GET = createAuthHandler;
export const POST = createAuthHandler;
