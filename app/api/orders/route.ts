import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: { include: { product: true } } },
  });
  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  const body = await req.json();
  const order = await prisma.order.create({
    data: {
      customerName: body.customerName,
      email: body.email,
      total: Number(body.total),
      status: "pending",
      items: {
        create: body.items.map((item: any) => ({
          quantity: Number(item.quantity),
          price: Number(item.price),
          product: { connect: { id: item.productId } },
        })),
      },
    },
  });
  return NextResponse.json(order, { status: 201 });
}
