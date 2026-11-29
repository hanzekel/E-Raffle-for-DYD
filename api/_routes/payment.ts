import crypto from 'crypto';
import { withMiddleware } from '../_lib/middleware';
import { registrationSchema, paymentSchema } from '../_lib/validation';
import { ApiError } from '../_lib/errors';
import { prisma } from '../_lib/prisma';
import { sendSubmissionConfirmationEmail } from '../_lib/email';

const fullSchema = registrationSchema.and(paymentSchema);

async function handler(req: any, res: any) {
  const result = fullSchema.safeParse(req.body);
  if (!result.success) {
    throw new ApiError(400, result.error.errors.map(e => e.message).join(', '), 'VALIDATION_ERROR');
  }

  const data = result.data;
  
  // TODO: integrate ClamAV or similar for virus scanning on the uploaded file

  const hasCustomRef = Boolean(data.referenceNumber);
  const storedRef = hasCustomRef
    ? data.referenceNumber
    : `REF-${crypto.randomBytes(5).toString('hex').toUpperCase()}`;

  // Check duplicate reference number only when the buyer entered one
  if (hasCustomRef) {
    const existing = await prisma.registration.findUnique({
      where: { referenceNumber: storedRef },
    });

    if (existing) {
      throw new ApiError(
        409,
        `Reference number "${storedRef}" already exists in our system. Please check and enter the new Reference Number from your GCash receipt.`,
        'DUPLICATE_REFERENCE',
      );
    }
  }

  const TICKET_PRICE = Number(process.env.TICKET_PRICE || '20');
  const totalAmount = data.ticketCount * TICKET_PRICE;

  const registration = await prisma.registration.create({
    data: {
      fullName: data.fullName,
      email: data.email,
      contactNumber: data.contactNumber,
      campName: data.campName,
      ticketCount: data.ticketCount,
      totalAmount,
      paymentMethod: data.paymentMethod,
      referenceNumber: storedRef,
      proofOfPaymentUrl: data.proofOfPaymentPath,
      status: 'pending',
    },
  });

  // Send non-blocking submission receipt email so valid registrations never fail on SMTP
  let emailSent = false;
  try {
    await sendSubmissionConfirmationEmail({
      id: registration.id,
      fullName: registration.fullName,
      email: registration.email,
      ticketCount: registration.ticketCount,
      totalAmount,
      referenceNumber: hasCustomRef ? registration.referenceNumber : 'Submitted via receipt screenshot',
    });
    emailSent = true;
  } catch (err) {
    console.warn('Submission confirmation email failed:', (err as any)?.message || err);
  }

  return res.status(200).json({
    success: true,
    data: {
      registrationId: registration.id,
      emailSent,
    },
  });
}

export default withMiddleware(handler, {
  methods: ['POST'],
  rateLimit: {
    max: 100,
    windowMinutes: 60, // High enough for shared camp/venue WiFi
  },
});
