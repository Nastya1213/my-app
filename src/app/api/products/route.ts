import { NextRequest, NextResponse } from 'next/server';
import { CreateProductSchema } from '../../../lib/validation';
import type { CreateProductInput } from '../../../types/ProductInput';
import { getProductsDb, getProductByIdDb, deleteProductDb, addProductDb } from '../../../db/productDb';


export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const idParam = url.searchParams.get('id');

    if (idParam) {
      // Получаем продукт по ID
      const id = Number(idParam);
      const product = await getProductByIdDb(id);
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
      return NextResponse.json(product);
    }

    // Получаем все продукты
    const products = await getProductsDb();
    return NextResponse.json(products);
  } catch (err) {
    console.error('GET /api/products error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}


export async function DELETE(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const idParam = url.searchParams.get('id');

    if (!idParam) {
      return NextResponse.json({ error: 'Missing product ID' }, { status: 400 });
    }

    const deleted = await deleteProductDb(Number(idParam));
    if (!deleted) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/products error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const result = CreateProductSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }

  // Преобразуем API-данные в Entity-данные
  const input: CreateProductInput = {
    category_id: result.data.category_id,
    name: result.data.name,
    description: result.data.description,
    price: result.data.price,
    remains: result.data.remains,
    is_available: result.data.is_available,
    image_url: result.data.image_url,
    additional_images: result.data.additional_images,
    popularity_score: result.data.popularity_score,
  };

  const product = await addProductDb(input);
  return NextResponse.json(product, { status: 201 });
}
