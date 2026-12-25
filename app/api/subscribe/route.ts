import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import GuideEmail from '@/emails/GuideEmail';

// Initialize Resend only if API key is available
const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

// Subscribers live in Resend contacts (Dashboard → Audience). Managing contacts
// needs an API key that is allowed to do more than send mail.
async function isSubscribed(client: Resend, email: string) {
  const { data } = await client.contacts.get({ email });
  return Boolean(data);
}

async function saveContact(client: Resend, email: string) {
  const { error } = await client.contacts.create({ email });
  // Don't fail the request: the visitor should still get the guide
  if (error) console.error('Resend contact was not saved:', error);
}

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    if (!resend) {
      console.error('RESEND_API_KEY is not configured: cannot save or send.');
      return NextResponse.json(
        { message: 'Email delivery not configured' },
        { status: 500 }
      );
    }

    if (await isSubscribed(resend, email)) {
      return NextResponse.json(
        { message: 'Email already subscribed' },
        { status: 200 }
      );
    }

    // Saved before sending, so the address is kept even if delivery fails
    await saveContact(resend, email);

    try {
      const { data, error } = await resend.emails.send({
        from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
        to: [email],
        subject: 'Ваш гайд по принятию решений',
        react: GuideEmail({ userEmail: email }),
      });

      if (error) {
        console.error('Resend error:', error);
        // Email saved but sending failed
        return NextResponse.json(
          { message: 'Email saved but sending failed. Please check your Resend configuration.' },
          { status: 500 }
        );
      }

      return NextResponse.json(
        {
          message: 'Successfully subscribed and email sent!',
          data
        },
        { status: 200 }
      );
    } catch (emailError: any) {
      console.error('Email sending error:', emailError);
      return NextResponse.json(
        { message: 'Email saved but sending failed' },
        { status: 500 }
      );
    }

  } catch (error: any) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { error: 'Failed to process subscription' },
      { status: 500 }
    );
  }
}
