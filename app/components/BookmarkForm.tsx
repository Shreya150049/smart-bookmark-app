'use client'

import { useState } from 'react'
import { addBookmark } from '../actions/bookmark-actions'
import toast from 'react-hot-toast'

export default function BookmarkForm() {
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    try {
      await addBookmark(formData)
      toast.success('Bookmark added successfully!')
      // Reset form
      const form = document.getElementById('bookmark-form') as HTMLFormElement
      form?.reset()
    } catch (error) {
      toast.error('Failed to add bookmark')
      console.error('Error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form
      id="bookmark-form"
      action={handleSubmit}
      className="mb-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
        Add New Bookmark
      </h2>
      <div className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            required
            placeholder="Enter bookmark title"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div>
          <label
            htmlFor="url"
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            URL
          </label>
          <input
            type="url"
            id="url"
            name="url"
            required
            placeholder="https://example.com"
            pattern="https?://.+"
            title="Please enter a valid URL starting with http:// or https://"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Adding...' : 'Add Bookmark'}
        </button>
      </div>
    </form>
  )
}