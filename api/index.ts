// Full-site closed response for all API routes while e-raffle is shut down
import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(_req: VercelRequest, res: VercelResponse) {
  return res.status(403).json({
    success: false,
    error: {
      code: 'RAFFLE_CLOSED',
      message: 'THE E-RAFFLE IS NOW CLOSED. THANK YOU FOR PARTICIPATING!',
    },
  });
}
