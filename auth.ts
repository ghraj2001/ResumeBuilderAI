import NextAuth from 'next-auth';
import authConfig from './auth.config';

// Handle server-side auth setup
const getServerAuthOptions = async () => {
  // Start with the edge-compatible config
  const options = { ...authConfig };
  
  // Only in a server context (not edge runtime), load the full providers
  if (typeof process !== 'undefined' && process.env.NEXT_RUNTIME !== 'edge') {
    try {
      // Use proper dynamic import
      const authProviders = await import('./lib/auth-providers');
      options.providers = authProviders.getAuthProviders() as typeof authConfig.providers;
    } catch (error) {
      console.error('Failed to load auth providers:', error);
    }
  }
  
  return options;
};

// Create and export auth config - this is processed at build time for static routes
// and runtime for dynamic routes
export const { auth, handlers, signOut, signIn } = NextAuth(authConfig);

// Export the base config for client usage
export { authConfig };

// Export the getServerAuthOptions function for server usage
export { getServerAuthOptions };
