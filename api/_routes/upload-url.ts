import { withMiddleware } from '../_lib/middleware';
import { ApiError } from '../_lib/errors';

async function handler() {
  throw new ApiError(
    403,
    'THE E-RAFFLE IS NOW CLOSED. THANK YOU FOR PARTICIPATING!',
    'RAFFLE_CLOSED',
  );
}

export default withMiddleware(handler, {
  methods: ['POST'],
  rateLimit: {
    max: 120,
    windowMinutes: 60,
  },
});
