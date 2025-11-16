// app/api/products/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getProductByIdDb, deleteProductDb } from '../../../../db/productDb';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // ← Promise!
) {
  // Дождись params
  const { id: idString } = await params;

  const id = Number(idString);
  if (isNaN(id) || id <= 0) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  const product = await getProductByIdDb(id);
  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json(product);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: idString } = await params;
  const id = Number(idString);

  if (isNaN(id) || id <= 0) {
    return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
  }

  const deleted = await deleteProductDb(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}