import { createClient } from '@supabase/supabase-js';
import { ApiResponse, ApiListResponse, PricingRequest } from '@/lib/types';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10');
    const offset = parseInt(searchParams.get('offset') || '0');
    const status = searchParams.get('status');

    let query = supabase.from('pricing_requests').select('*', { count: 'exact' });

    if (status) {
      query = query.eq('status', status);
    }

    const { data, count, error } = await query
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error) throw error;

    const response: ApiListResponse<PricingRequest> = {
      success: true,
      data: data as PricingRequest[],
      count: count || 0,
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    const response: ApiResponse<null> = {
      success: false,
      error: errorMessage,
    };
    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();

    const { data, error } = await supabase
      .from('pricing_requests')
      .insert([
        {
          full_name: body.full_name,
          email: body.email,
          phone: body.phone || null,
          business_name: body.business_name,
          industry: body.industry || null,
          city: body.city,
          website: body.website || null,
          primary_goal: body.primary_goal,
          message: body.message || null,
          status: 'pending',
        },
      ])
      .select()
      .single();

    if (error) throw error;

    const response: ApiResponse<PricingRequest> = {
      success: true,
      data: data as PricingRequest,
      message: 'Pricing request submitted successfully',
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    const response: ApiResponse<null> = {
      success: false,
      error: errorMessage,
    };
    return NextResponse.json(response, { status: 500 });
  }
}
