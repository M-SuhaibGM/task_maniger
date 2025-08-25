import { query } from '../../lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const results = await query({
      query: 'SELECT * FROM lists ORDER BY created_at DESC',
      values: [],
    });

    return NextResponse.json({ lists: results });
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}




export async function POST(request) {
  try {
    const { title } = await request.json()

    const result = await query({
      query: `
      INSERT INTO lists (title)
      VALUES (?)
    `,
      values: [title],
    });
    const results = await query({
      query: `
    SELECT *
    FROM lists
    ORDER BY created_at DESC
  `,
      values: [],
    });
    return NextResponse.json({ list: results });

  } catch (error) {
    console.error('Error creating card:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('listId');
    // Delete the list
    await query({
      query: 'DELETE FROM lists WHERE id = ?',
      values: [parseInt(id)],
    });

    const results = await query({
      query: `
    SELECT *
    FROM lists
    ORDER BY created_at DESC
  `,
      values: [],
    });
    return NextResponse.json({
      success: true,
      message: "list deleted successfully",
      lists: results

    });

  } catch (error) {
    console.error('Error deleting list:', error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
        message: error.message
      },
      { status: 500 }
    );
  }
}
