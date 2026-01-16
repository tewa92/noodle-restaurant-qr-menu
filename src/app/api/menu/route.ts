
import { NextResponse } from 'next/server';
import { getMenuData } from '@/lib/googleSheets';

export async function GET() {
  try {
    const data = await getMenuData();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch menu data', details: error instanceof Error ? error.message : 'Unknown error' }, 
      { status: 500 }
    );
  }
}
