import { useState } from 'react'
import axios from 'axios'

// Free dummy API for practice (it does not really save data, it only pretends to)
const BASE_URL = 'https://jsonplaceholder.typicode.com/posts'

function VibeAPI() {
  // ---------- STATE ----------
  const [posts, setPosts] = useState([])      // list of posts shown on screen
  const [title, setTitle] = useState('')      // input: title
  const [body, setBody] = useState('')        // input: body
  const [editId, setEditId] = useState(null)  // id of the post being edited (null = adding new)
  const [message, setMessage] = useState('')  // status message for the student

  // ---------- GET : read data ----------
  const getPosts = async () => {
    try {
      // limit to 5 posts so the list stays short
      const response = await axios.get(BASE_URL + '?_limit=5')
      setPosts(response.data)
      setMessage('GET: fetched ' + response.data.length + ' posts')
    } catch (error) {
      setMessage('GET failed: ' + error.message)
    }
  }

  // ---------- POST : create new data ----------
  const addPost = async () => {
    try {
      const newPost = { title: title, body: body, userId: 1 }
      const response = await axios.post(BASE_URL, newPost)
      // server replies with the created post (id is always 101 in this dummy API)
      // so we give it a unique id ourselves to keep the demo working
      const created = { ...response.data, id: Date.now() }
      setPosts([created, ...posts])
      setMessage('POST: created a new post')
      clearForm()
    } catch (error) {
      setMessage('POST failed: ' + error.message)
    }
  }

  // ---------- PUT : update existing data ----------
  const updatePost = async () => {
    try {
      const updated = { id: editId, title: title, body: body, userId: 1 }
      // NOTE: the dummy API only knows ids 1 to 100, so new posts (big ids) are updated locally
      await axios.put(BASE_URL + '/' + (editId <= 100 ? editId : 1), updated)
      // replace the old post with the updated one in our list
      setPosts(posts.map((p) => (p.id === editId ? updated : p)))
      setMessage('PUT: updated post ' + editId)
      clearForm()
    } catch (error) {
      setMessage('PUT failed: ' + error.message)
    }
  }

  // ---------- DELETE : remove data ----------
  const deletePost = async (id) => {
    try {
      await axios.delete(BASE_URL + '/' + (id <= 100 ? id : 1))
      // remove the post from our list
      setPosts(posts.filter((p) => p.id !== id))
      setMessage('DELETE: removed post ' + id)
    } catch (error) {
      setMessage('DELETE failed: ' + error.message)
    }
  }

  // ---------- HELPERS ----------
  // when Edit is clicked, copy the post into the form
  const startEdit = (post) => {
    setEditId(post.id)
    setTitle(post.title)
    setBody(post.body)
  }

  const clearForm = () => {
    setTitle('')
    setBody('')
    setEditId(null)
  }

  // one button for both: PUT if editing, otherwise POST
  const handleSubmit = () => {
    if (title === '' || body === '') {
      setMessage('Please enter title and body')
      return
    }
    if (editId === null) {
      addPost()
    } else {
      updatePost()
    }
  }

  // ---------- UI ----------
  return (
    <div style={{ maxWidth: 600, margin: '20px auto', fontFamily: 'sans-serif' }}>
      <h2>VibeAPI - Axios GET, POST, PUT, DELETE</h2>

      {/* GET button */}
      <button onClick={getPosts}>GET Posts</button>

      {/* Form used for POST and PUT */}
      <div style={{ margin: '15px 0' }}>
        <h3>{editId === null ? 'Add Post (POST)' : 'Edit Post ' + editId + ' (PUT)'}</h3>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ display: 'block', width: '100%', marginBottom: 8 }}
        />
        <textarea
          placeholder="Body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          style={{ display: 'block', width: '100%', marginBottom: 8 }}
        />
        <button onClick={handleSubmit}>{editId === null ? 'Add (POST)' : 'Update (PUT)'}</button>
        {editId !== null && <button onClick={clearForm}>Cancel</button>}
      </div>

      {/* Status message */}
      <p><b>{message}</b></p>

      {/* List of posts */}
      {posts.map((post) => (
        <div key={post.id} style={{ border: '1px solid #ccc', padding: 10, marginBottom: 8 }}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
          <button onClick={() => startEdit(post)}>Edit</button>
          <button onClick={() => deletePost(post.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default VibeAPI
