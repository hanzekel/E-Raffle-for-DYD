import { z } from 'zod';

export const registrationSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100, 'Name must be at most 100 characters'),
  email: z.string().email('Invalid email address'),
  contactNumber: z.string().regex(/^09\d{9}$/, 'Must be a valid Philippine mobile number (e.g., 09123456789)'),
  campName: z.string().min(1, 'Camp name is required'),
  ticketCount: z.number().min(1, 'At least 1 ticket required').max(10, 'Maximum 10 tickets per registration'),
});

export const paymentSchema = z.object({
  paymentMethod: z.enum(['gcash']),
  referenceNumber: z
    .string()
    .trim()
    .optional()
    .transform((val) => (val ? val.toUpperCase() : ''))
    .refine(
      (val) => val === '' || /^[A-Z0-9]{8,30}$/.test(val),
      'Reference number must be 8-30 alphanumeric characters if provided'
    ),
  proofOfPaymentPath: z.string().min(1, 'Proof of payment is required'),
});

export const validateField = (schema: z.ZodSchema, fieldName: string, value: any): string | null => {
  if (schema instanceof z.ZodObject) {
    const fieldSchema = schema.shape[fieldName];
    if (fieldSchema) {
      const result = fieldSchema.safeParse(value);
      if (!result.success) {
        return result.error.errors[0].message;
      }
    }
  }
  return null;
};
