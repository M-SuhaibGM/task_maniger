"use client"
import React, { useState, useEffect } from 'react'
import { Plus, Bell } from 'lucide-react'
import './Page.css'
import List from './components/List'


const Page = () => {
  const [isInputVisible, setIsInputVisible] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [notifications, setNotifications] = useState([])
  const [lists, setLists] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const handleButtonClick = () => {
    setIsInputVisible(!isInputVisible)
  }

  const addNotification = (message, type = 'info') => {
    const id = Date.now()
    const notification = { id, message, type }
    setNotifications(prev => [...prev, notification])

    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }

  const fetchLists = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/lists')

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      setLists(data.lists)
      setError(null)
      addNotification('Lists loaded successfully', 'success')
    } catch (err) {
      console.error('Error fetching lists:', err)
      setError('Failed to load lists. Please try again later.')
      addNotification('Failed to load lists', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLists()
  }, [])


  const handleDelete = async (listId) => {
    try {
      const response = await fetch(`/api/lists?listId=${listId}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete list')
      }
      const data = await response.json()
      setLists(data.lists)
      addNotification('List Deleted successfully', 'success')

    } catch (error) {
      console.error('Error deleting list:', error)
      setError('Failed to delete list. Please try again.')

    }
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {

      if (inputValue == '') {
        return
      }
      const response = await fetch('/api/lists', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: inputValue
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create card')
      }
      const data = await response.json()
      setIsInputVisible(!isInputVisible)
      setLists(data.list)
      // fetchLists()
      setInputValue('')
      addNotification(' list Created successfully', 'success')
    } catch (error) {
      console.error('Error creating list:', error)
      addNotification('Failed to create list', 'error')
    }

  }

  return (
    <div className="page-container">
      {/* Notifications */}
      <div className="notifications-container">
        {notifications.map(notification => (
          <div key={notification.id} className={`notification ${notification.type}`}>
            <Bell size={16} />
            <span>{notification.message}</span>
          </div>
        ))}
      </div>

      <div className="content">
        <button
          className="long-button"
          onClick={handleButtonClick}
        >
          <Plus size={20} className="plus-icon" />
          Add New List
        </button>

        {isInputVisible && (
          <form className="input-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter something..."
              className="text-input"
              autoFocus
            />
            <button type="submit" className="submit-button">
              Submit
            </button>
          </form>
        )}
      </div>
      <div className="list-container">
        <h1>Your Lists</h1>

        <div className="lists-grid">
          {lists.length === 0 && <>
            <div className="list-container">
              <div className="empty-state">
                <p>No lists found. Create your first list!</p>
              </div>
            </div>
          </>}
          {lists.map((list) => (
            <List loading={loading}
              error={error}
              list={list}
              key={list.id}
              fetchLists={fetchLists}
              addNotification={addNotification}
              handleDelete={handleDelete}
            />

          ))}
        </div>
        <button onClick={fetchLists} className="refresh-btn">
          Refresh Lists
        </button>
      </div>
    </div>

  )
}

export default Page