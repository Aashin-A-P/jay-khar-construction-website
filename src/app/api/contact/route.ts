import { NextResponse } from 'next/server';
import { contactFieldLimits } from '@/config/form-limits';
import { notify, sendEnquiryEmail } from '@/server/email/mailer';
import { readFields, readSubmissionBody, SubmissionError, validateEmail } from '@/server/validation';

const maxContactBodyBytes = 32 * 1024;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
    if (contentType !== 'application/json') {
      throw new SubmissionError('Send this enquiry as JSON.', 415);
    }

    const body = await readSubmissionBody(request, maxContactBodyBytes);
    let payload: unknown;
    try {
      payload = JSON.parse(body.toString('utf8'));
    } catch {
      throw new SubmissionError('Invalid enquiry data.', 400);
    }
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new SubmissionError('Invalid enquiry data.', 400);
    }
    const fields = payload as Record<string, unknown>;
    const enquiry = fields.kind === 'enquiry';
    const data = readFields(
      field => fields[field],
      contactFieldLimits,
      enquiry ? ['name', 'phone', 'project_type'] : ['name', 'email', 'subject', 'message'],
    );
    if ((!enquiry || data.email) && !validateEmail(data.email)) {
      throw new SubmissionError('A valid email address is required.');
    }

    if (enquiry) {
      await sendEnquiryEmail({
        name: data.name,
        phone: data.phone,
        service: data.project_type,
        location: data.location,
        details: data.message,
      });
      return NextResponse.json({ message: 'Message received.' }, { status: 201 });
    }

    await notify(
      'New Contact Enquiry',
      {
        Name: data.name,
        Email: data.email,
        Phone: data.phone,
        'Project Type': data.project_type,
        'Approximate Budget': data.budget,
        Location: data.location,
        Subject: data.subject,
        Message: data.message,
      },
      'A visitor submitted a new project enquiry through the website contact form.',
    );

    return NextResponse.json({ message: 'Message received.' }, { status: 201 });
  } catch (error) {
    if (error instanceof SubmissionError) {
      return NextResponse.json({ message: error.message }, { status: error.status });
    }
    return NextResponse.json({ message: 'Unable to send message.' }, { status: 500 });
  }
}
