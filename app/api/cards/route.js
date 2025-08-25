// app/api/cards/route.js
import { query } from '../../lib/db';
import { NextResponse } from 'next/server';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const listId = searchParams.get('listId');

        // Fetch cards for the specific list
        const cards = await query({
            query: `
        SELECT 
          id,
          title,
          checked,
          list_id,
          created_at,
          updated_at
        FROM cards 
        WHERE list_id = ? 
        ORDER BY created_at DESC
      `,
            values: [parseInt(listId)],
        });

        return NextResponse.json({
            success: true,
            cards
        });

    } catch (error) {
        console.error('Error fetching cards:', error);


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





// Add this to your existing cards route
export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('cardId');
        // Delete the card
        await query({
            query: 'DELETE FROM cards WHERE id = ?',
            values: [parseInt(id)],
        });

        return NextResponse.json({
            success: true,
            message: "Card deleted successfully",

        });

    } catch (error) {
        console.error('Error deleting card:', error);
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


export async function POST(request) {
    try {
        const { title, list_id, checked = false } = await request.json()

        const result = await query({
            query: `
        INSERT INTO cards (title, list_id, checked)
        VALUES (?, ?, ?)
      `,
            values: [title, list_id, checked,],
        });


        const cards = await query({
            query: `
        SELECT 
          id,
          title,
          checked,
          list_id,
          created_at,
          updated_at
        FROM cards 
        WHERE list_id = ? 
        ORDER BY created_at DESC
      `,
            values: [parseInt(list_id)],
        });
        return NextResponse.json({ cards });

    } catch (error) {
        console.error('Error creating card:', error);
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}


export async function PUT(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('cardId');

       
        // Check if the card exists
        const [existingCard] = await query({
            query: 'SELECT * FROM cards WHERE id = ?',
            values: [parseInt(id)],
        });

       
        // Toggle the checked status
        const currentChecked = Boolean(existingCard.checked);
        const newChecked = !currentChecked;

        
        await query({
            query: 'UPDATE cards SET checked = ? WHERE id = ?',
            values: [newChecked ? 1 : 0, parseInt(id)],
        });

        // Fetch the updated card to return
        const [updatedCard] = await query({
            query: 'SELECT * FROM cards WHERE id = ?',
            values: [parseInt(id)],
        });

        // Convert database values to proper JavaScript types
        const formattedCard = {
            ...updatedCard,
            checked: Boolean(updatedCard.checked)
        };

        return NextResponse.json({
            success: true,
            message: "Card updated successfully",
            card: formattedCard
        });

    } catch (error) {
        console.error('Error updating card:', error);
        return NextResponse.json(
            {
                success: false,
                error: "Internal Server Error"
            },
            { status: 500 }
        );
    }
}