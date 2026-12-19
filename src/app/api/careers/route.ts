import { NextResponse } from 'next/server';
import { careerFieldLimits, maxResumeBytes } from '@/config/form-limits';
import { notify } from '@/server/email/mailer';
import { readResume } from '@/server/resume';
import { readFields, readSubmissionBody, SubmissionError, validateEmail } from '@/server/validation';

const maxApplicationBodyBytes = maxResumeBytes + 64 * 1024;

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    if (contentType.split(';')[0].trim().toLowerCase() !== 'multipart/form-data') {
      throw new SubmissionError('Submit the resume through the upload form.', 415);
    }

    const body = await readSubmissionBody(request, maxApplicationBodyBytes);
    let formData: FormData;
    try {
      formData = await new Response(body, { headers: { 'Content-Type': contentType } }).formData();
    } catch {
      throw new SubmissionError('Invalid resume submission.', 400);
    }
    const data = readFields(field => formData.get(field), careerFieldLimits, ['name', 'phone', 'email']);
    if (!validateEmail(data.email)) throw new SubmissionError('A valid email address is required.');
    const resume = await readResume(formData.get('resume'));

    await notify(
      'New Career Application',
      {
        Name: data.name,
        Phone: data.phone,
        Email: data.email,
        'Preferred Area': data.preferred_area,
        Education: data.education,
        Experience: data.experience_years,
        Address: data.address,
        Message: data.message,
        Resume: resume.filename,
      },
      'A candidate submitted a new career application through the website careers form.',
      [resume],
    );

    return NextResponse.json({ message: 'Application received.' }, { status: 201 });
  } catch (error) {
    if (error instanceof SubmissionError) {
      return NextResponse.json({ message: error.message }, { status: error.status });
    }
    return NextResponse.json({ message: 'Unable to submit application.' }, { status: 500 });
  }
}
