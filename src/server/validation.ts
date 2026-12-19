export class SubmissionError extends Error {
  constructor(message: string, readonly status = 422) {
    super(message);
  }
}

export async function readSubmissionBody(request: Request, maxBytes: number) {
  const tooLarge = () => new SubmissionError('Submission is too large.', 413);
  if (Number(request.headers.get('content-length')) > maxBytes) throw tooLarge();
  if (!request.body) return Buffer.alloc(0);

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return Buffer.concat(chunks, bytes);
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        void reader.cancel().catch(() => {});
        throw tooLarge();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
}

export function readFields<Field extends string>(
  getValue: (field: NoInfer<Field>) => unknown,
  limits: Readonly<Record<Field, number>>,
  required: readonly NoInfer<Field>[],
) {
  const data = {} as Record<Field, string>;
  for (const field of Object.keys(limits) as Field[]) {
    const label = field.replaceAll('_', ' ').replace(/^\w/, letter => letter.toUpperCase());
    const value = getValue(field) ?? '';
    if (typeof value !== 'string') throw new SubmissionError(label + ' must be text.');
    if (value.length > limits[field]) {
      throw new SubmissionError(label + ' must be ' + limits[field] + ' characters or fewer.');
    }
    data[field] = value.trim();
    if (!data[field] && required.includes(field)) {
      throw new SubmissionError(label + ' is required.');
    }
  }
  return data;
}

export function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
