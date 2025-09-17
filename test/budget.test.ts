import { describe, it, expect } from 'vitest';
import { createBuyerSchema } from '../src/lib/validators';

describe('budget validator', () => {
  it('rejects budgetMax < budgetMin', () => {
    const data = { fullName:'Abc', phone:'1234567890', city:'Chandigarh', propertyType:'Plot', purpose:'Buy', timeline:'0-3m', source:'Website', budgetMin:1000, budgetMax:500 };
    expect(() => createBuyerSchema.parse(data)).toThrow();
  });

  it('allows when budgetMax >= budgetMin', () => {
    const data = { fullName:'Abc', phone:'1234567890', city:'Chandigarh', propertyType:'Plot', purpose:'Buy', timeline:'0-3m', source:'Website', budgetMin:1000, budgetMax:1500 };
    expect(() => createBuyerSchema.parse(data)).not.toThrow();
  });
});
