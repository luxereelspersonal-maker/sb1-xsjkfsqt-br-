import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !anonKey) {
      return NextResponse.json({
        success: false,
        error: 'Server configuration error',
      }, { status: 500 });
    }

    const supabase = createClient(url, anonKey, {
      auth: { persistSession: false },
    });

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({
        success: false,
        error: 'Invalid request body',
      }, { status: 400 });
    }

    const { name, email, business, city, interests, phone, message } = body;

    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json({
        success: false,
        error: 'Missing required fields',
      }, { status: 400 });
    }

    const { data, error } = await supabase
      .from('enquires')
      .insert([
        {
          name: name.trim(),
          email: email.trim(),
          business: business?.trim() || null,
          city: city?.trim() || null,
          interests: interests || [],
          phone: phone?.trim() || null,
          message: message?.trim() || null,
        },
      ])
      .select();

    if (error) {
      console.error('Insert error:', error);
      return NextResponse.json({
        success: false,
        error: error.message || 'Failed to submit enquiry',
      }, { status: 400 });
    }

    try {
      await fetch('https://hook.eu1.make.com/t92cq3vnv4thn27vmqse1nleut15phrd', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone?.trim() || null,
          message: message?.trim() || null,
          business: business?.trim() || null,
          city: city?.trim() || null,
          interests: interests || [],
        }),
      });
    } catch (webhookError) {
      console.error('Webhook error:', webhookError);
    }

    return NextResponse.json({
      success: true,
      data: data?.[0],
    }, { status: 201 });
  } catch (error) {
    console.error('Endpoint error:', error);
    return NextResponse.json({
      success: false,
      error: 'Server error',
    }, { status: 500 });
  }
}
