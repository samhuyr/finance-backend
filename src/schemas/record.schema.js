const { z } = require('zod');

const createRecordSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(['income', 'expense']),
  category_id: z.number().int().optional(),
  description: z.string().optional(),
  record_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

const updateRecordSchema = createRecordSchema.partial();

module.exports = { createRecordSchema, updateRecordSchema };