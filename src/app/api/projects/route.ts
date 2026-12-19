import { NextResponse } from 'next/server';
import { getProjects } from '@/server/projects/catalog';

export function GET() {
  return NextResponse.json(getProjects());
}
