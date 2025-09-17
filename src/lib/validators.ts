import { z } from 'zod';

export const CITY = ['Chandigarh','Mohali','Zirakpur','Panchkula','Other'] as const;
export const PROPERTY = ['Apartment','Villa','Plot','Office','Retail'] as const;
export const BHK = ['1','2','3','4','Studio'] as const;
export const PURPOSE = ['Buy','Rent'] as const;
export const TIMELINE = ['0-3m','3-6m','>6m','Exploring'] as const;
export const SOURCE = ['Website','Referral','Walk-in','Call','Other'] as const;
export const STATUS = ['New','Qualified','Contacted','Visited','Negotiation','Converted','Dropped'] as const;

export const buyerBase = z.object({
  fullName: z.string().min(2).max(80),
  email: z.string().email().optional().or(z.literal('')).transform(v => v || undefined),
  phone: z.string().regex(/^[0-9]{10,15}$/, 'phone must be numeric 10-15 digits'),
  city: z.enum(CITY as any),
  propertyType: z.enum(PROPERTY as any),
  bhk: z.string().optional(),
  purpose: z.enum(PURPOSE as any),
  budgetMin: z.number().int().positive().optional(),
  budgetMax: z.number().int().positive().optional(),
  timeline: z.enum(TIMELINE as any),
  source: z.enum(SOURCE as any),
  notes: z.string().max(1000).optional(),
  tags: z.array(z.string()).optional(),
  status: z.enum(STATUS as any).optional(),
});

export const createBuyerSchema = buyerBase.superRefine((data, ctx) => {
  if (data.budgetMin && data.budgetMax && data.budgetMax < data.budgetMin) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'budgetMax must be >= budgetMin',
      path: ['budgetMax'],
    });
  }
  if (['Apartment','Villa'].includes(data.propertyType)) {
    if (!data.bhk) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'bhk is required for Apartment/Villa',
        path: ['bhk'],
      });
    } else {
      if (!['1','2','3','4','Studio'].includes(data.bhk)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'invalid bhk',
          path: ['bhk'],
        });
      }
    }
  }
});
