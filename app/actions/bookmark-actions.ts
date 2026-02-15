'use server'

import { createServerClient } from '../lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addBookmark(formData: FormData) {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    throw new Error('Not authenticated')
  }

  const title = formData.get('title') as string
  const url = formData.get('url') as string

  if (!title || !url) {
    throw new Error('Title and URL are required')
  }

  // Validate URL format
  try {
    new URL(url)
  } catch {
    throw new Error('Invalid URL format')
  }

  const { error } = await supabase
    .from('bookmarks')
    .insert({
      title: title.trim(),
      url: url.trim(),
      user_id: user.id
    })

  if (error) {
    console.error('Supabase error:', error)
    throw new Error('Failed to add bookmark')
  }

  revalidatePath('/')
}

export async function deleteBookmark(id: string) {
  const supabase = createServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    throw new Error('Not authenticated')
  }

  const { error } = await supabase
    .from('bookmarks')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id) // Extra safety: ensure user owns the bookmark

  if (error) {
    console.error('Supabase error:', error)
    throw new Error('Failed to delete bookmark')
  }

  revalidatePath('/')
}