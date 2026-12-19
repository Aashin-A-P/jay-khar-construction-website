import { NextResponse } from 'next/server';
import { notify, sendEnquiryEmail } from '@/server/email/mailer';
import { requireFields, validateEmail } from '@/server/validation';

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as Record<string, unknown>;
    const enquiry = data.kind === 'enquiry';
    const missing = requireFields(data, enquiry ? ['name', 'phone', 'project_type'] : ['name', 'email', 'subject', 'message']);

    if (missing) {
      return NextResponse.json({ message: missing }, { status: 422 });
    }

    if ((!enquiry || data.email) && !validateEmail(data.email)) {
      return NextResponse.json({ message: 'A valid email address is required.' }, { status: 422 });
    }

    if (enquiry) {
      const value = (field: string) => String(data[field] ?? '').trim();
      await sendEnquiryEmail({
        name: value('name'),
        phone: value('phone'),
        service: value('project_type'),
        location: value('location'),
        details: value('message'),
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
  } catch {
    return NextResponse.json({ message: 'Unable to send message.' }, { status: 500 });
  }
}
