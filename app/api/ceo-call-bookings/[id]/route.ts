import { createClient } from '@supabase/supabase-js';
import { ApiResponse, CEOCallBooking } from '@/lib/types';
import { NextRequest, NextResponse } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> {
  try {
    const { id } = params;

    const { data, error } = await supabase
      .from('ceo_call_bookings')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    if (!data) {
      return NextResponse.json(
        { success: false, error: 'CEO call booking not found' },
        { status: 404 }
      );
    }

    const response: ApiResponse<CEOCallBooking> = {
      success: true,
      data: data as CEOCallBooking,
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

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> {
  try {
    const { id } = params;
    const body = await request.json();

    const { data, error } = await supabase
      .from('ceo_call_bookings')
      .update({
        status: body.status,
        ...(body.name && { name: body.name }),
        ...(body.email && { email: body.email }),
        ...(body.selected_slot && { selected_slot: body.selected_slot }),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    if (!data) {
      return NextResponse.json(
        { success: false, error: 'CEO call booking not found' },
        { status: 404 }
      );
    }

    const response: ApiResponse<CEOCallBooking> = {
      success: true,
      data: data as CEOCallBooking,
      message: 'CEO call booking updated successfully',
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

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
): Promise<NextResponse> {
  try {
    const { id } = params;

    const { error } = await supabase
      .from('ceo_call_bookings')
      .delete()
      .eq('id', id);

    if (error) throw error;

    const response: ApiResponse<null> = {
      success: true,
      message: 'CEO call booking deleted successfully',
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
