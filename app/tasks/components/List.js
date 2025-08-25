"use client"
import React, { useState, useEffect } from 'react'
import './List.css'
import { Plus, Trash } from 'lucide-react'
import CardLoader from './Cardloader'


const List = ({ loading, list, fetchLists, addNotification, handleDelete }) => {
    const [activeInputs, setActiveInputs] = useState({})
    const [cards, setCards] = useState([])
    const [error, setError] = useState(null)
    const [Cardloading, setCardLoading] = useState(true)

    useEffect(() => {
        fetchCards()
    }, [list.id])
    const fetchCards = async () => {
        try {
            setCardLoading(true)
            const response = await fetch(`/api/cards?listId=${list.id}`)
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }
            const data = await response.json()
            setCards(data.cards)
            setError(null)
        } catch (err) {
            console.error('Error fetching cards:', err)
            setError('Failed to load cards. Please try again later.')
        } finally {
            setCardLoading(false)
        }
    }

    const toggleInput = (listId) => {
        setActiveInputs(prev => ({
            ...prev,
            [listId]: !prev[listId]
        }))
    }

    const handleAddCard = async (listId, cardTitle) => {

        try {
            const response = await fetch('/api/cards', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    title: cardTitle,
                    list_id: listId
                }),
            })

            if (!response.ok) {
                throw new Error('Failed to create card')
            }
            toggleInput(listId)
            const data = await response.json()
            setCards(data.cards)
            addNotification('Card created successfully', 'success')
        } catch (error) {
            console.error('Error creating card:', error)
            addNotification('Failed to create card', 'error')
        }
    }

    if (loading) {
        return (
            <div className="list-container">
                <div className="loading">Loading lists...</div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="list-container">
                <div className="error">
                    <p>{error}</p>
                    <button onClick={fetchLists} className="retry-btn">
                        Try Again
                    </button>
                </div>
            </div>
        )
    }


    return (
        <div className="list-card">
            <div className='list-header'>
                <h2 className="list-title">{list.title}</h2>

                <button
                    className="del-button "
                    onClick={() => {
                        if (window.confirm('Are you sure you want to delete this list?')) {
                            handleDelete(list.id)
                        }
                    }}
                >
                    <Trash size={20} />
                </button>
                <button
                    className="add-card-btn"
                    onClick={() => toggleInput(list.id)}
                >
                    <Plus size={20} />
                </button>
            </div>

            {/* Card Input */}
            {activeInputs[list.id] && (
                <div className="card-input-container">
                    <input
                        type="text"
                        placeholder="Enter card title..."
                        className="card-input"
                        onKeyPress={(e) => {
                            if (e.key === 'Enter' && e.target.value.trim()) {
                                handleAddCard(list.id, e.target.value.trim())
                                e.target.value = ''
                            }
                        }}
                        autoFocus
                    />
                    <button
                        className="submit-card-btn"
                        onClick={(e) => {
                            const input = e.target.previousElementSibling
                            if (input.value.trim()) {
                                handleAddCard(list.id, input.value.trim())
                                input.value = ''
                            }
                        }}
                    >
                        Add
                    </button>
                </div>
            )}

            {/* Cards List */}

            <div className="cards-container">

                {Cardloading ?? <div className="cards-loading">
                    <div className="loading-spinner"></div>
                    <span>Loading cards...</span>
                </div>}
                {cards?.length == 0 ? <div className="cards-empty">
                    <p>No cards in this list yet</p>
                </div> : <>  {cards.map((card) => (

                    <CardLoader
                        key={card.id}
                        Card={card}
                        addNotification={addNotification}
                        fetchCards={fetchCards}
                    />
                ))}
                </>
                }
            </div>
        </div>
    )
}

export default List