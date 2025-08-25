"use client"
import React, { useState } from 'react'
import { Check, Square, Trash2 } from 'lucide-react'
import './Card.css'


const CardLoader = ({ fetchCards, Card, addNotification}) => {


    const [error, setError] = useState(null)
    const [card, setCard] = useState(Card)


    const handleToggle = async (cardId, currentChecked) => {
        try {
            const response = await fetch(`/api/cards?cardId=${cardId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    checked: !currentChecked
                }),
            })
            if (!response.ok) {
                throw new Error('Failed to update card')
            }
            addNotification('Card UPDATED successfully', 'success')
            const data = await response.json()
            setCard(data.card)
        } catch (error) {
            console.error('Error updating card:', error)
            setError('Failed to update card. Please try again.')


        }
    }

    const handleDelete = async (cardId) => {
        try {
            const response = await fetch(`/api/cards?cardId=${cardId}`, {
                method: 'DELETE',
            })

            if (!response.ok) {
                throw new Error('Failed to delete card')
            }
            addNotification('Card Deleted successfully', 'success')
            fetchCards()
        } catch (error) {
            console.error('Error deleting card:', error)
            setError('Failed to delete card. Please try again.')

        }
    }

   
    if (error) {
        return (
            <div className="cards-error">
                <p>{error}</p>
                <button onClick={fetchCards} className="retry-btn">
                    Try Again
                </button>
            </div>
        )
    }

    return (

        <div key={card.id} className={`card ${card.checked ? 'completed' : ''}`}>
            <div className="card-content">
                <button
                    className="check-btn"
                    onClick={() => handleToggle(card.id, card.checked)}
                >
                    {card.checked ? (
                        <Check size={16} className="checked" />
                    ) : (
                        <Square size={16} className="unchecked" />
                    )}
                </button>

                <span className="card-title">{card.title}</span>

                <button
                    className="delete-btn"
                    onClick={() => {
                        if (window.confirm('Are you sure you want to delete this card?')) {
                            handleDelete(card.id)
                        }
                    }}
                >
                    <Trash2 size={14} />
                </button>
            </div>

        </div>

    )
}

export default CardLoader