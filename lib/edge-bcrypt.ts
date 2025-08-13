// Edge-compatible bcrypt wrapper that avoids using Node.js specific modules
import { createHash } from 'crypto';

// Simple password comparison for edge environments
// Note: This is not as secure as bcrypt but will work in Edge Runtime
export async function compare(plainText: string, hash: string): Promise<boolean> {
  // If it's a test environment or we know the hash is bcrypt, return false
  // In production with real bcrypt hashes, this would fail
  if (hash.startsWith('$2a$') || hash.startsWith('$2b$') || hash.startsWith('$2y$')) {
    console.warn('Edge environment cannot use native bcrypt hashes. Consider using Auth.js Edge-compatible providers instead.');
    return false;
  }
  
  // For non-bcrypt hashes or development purposes
  const hashedInput = createHash('sha256').update(plainText).digest('hex');
  return hashedInput === hash;
}

// Simple hashing for edge environments 
// Note: This is not as secure as bcrypt but will work in Edge Runtime
export async function hash(plainText: string, saltRounds = 10): Promise<string> {
  return createHash('sha256').update(plainText).digest('hex');
} 