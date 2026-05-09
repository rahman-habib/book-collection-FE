
import {
  Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Stack, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem,
  Alert, CircularProgress, Tooltip, Chip,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { useState,useEffect,useMemo } from 'react'

const emptyForm = { title: '', author: '', genre: '', publishedYear: '', description: '' }

export default function Books() {
  const { isAdmin } = useAuth()
  const [books, setBooks] = useState([])
  const [authors, setAuthors] = useState([])
  const [genres, setGenres] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true)
    setErr('')
    try {
      const [b, a, g] = await Promise.all([
        api.get('/books'),
        api.get('/authors'),
        api.get('/genres'),
      ])
      setBooks(unwrap(b.data))
      setAuthors(unwrap(a.data))
      setGenres(unwrap(g.data))
    } catch (e) {
      setErr(e.response?.data?.message || e.message || 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const authorMap = useMemo(() => Object.fromEntries(authors.map((a) => [a._id || a.id, a])), [authors])
  const genreMap = useMemo(() => Object.fromEntries(genres.map((g) => [g._id || g.id, g])), [genres])

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setOpen(true)
  }

  const openEdit = (book) => {
    setEditing(book)
    setForm({
      title: book.title || '',
      author: idOf(book.author),
      genre: idOf(book.genre),
      publishedYear: book.publishedYear ?? book.year ?? '',
      description: book.description || '',
    })
    setOpen(true)
  }

  const submit = async () => {
    setSaving(true)
    try {
      const payload = {
        title: form.title,
        author: form.author || undefined,
        genre: form.genre || undefined,
        publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined,
        description: form.description || undefined,
      }
      if (editing) {
        await api.put(`/books/${editing._id || editing.id}`, payload)
      } else {
        await api.post('/books', payload)
      }
      setOpen(false)
      await load()
    } catch (e) {
      setErr(e.response?.data?.message || e.response?.data?.error || e.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const onDelete = async (book) => {
    if (!confirm(`Delete "${book.title}"?`)) return
    try {
      await api.delete(`/books/${book._id || book.id}`)
      await load()
    } catch (e) {
      setErr(e.response?.data?.message || e.message || 'Delete failed')
    }
  }

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'flex-end' }} spacing={2} sx={{ mb: 4 }}>
        <Box>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 2 }}>The shelf</Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.6rem' } }}>Books</Typography>
          <Typography variant="body2" color="text.secondary">Browse, add and curate every volume in your collection.</Typography>
        </Box>
        {isAdmin && (
          <Button variant="contained" color="secondary" startIcon={<AddIcon />} onClick={openCreate} data-testid="add-book-btn">
            Add book
          </Button>
        )}
      </Stack>

      {err && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setErr('')}>{err}</Alert>}

      <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
        {loading ? (
          <Box sx={{ p: 6, textAlign: 'center' }}><CircularProgress /></Box>
        ) : books.length === 0 ? (
          <Box sx={{ p: 6, textAlign: 'center', color: 'text.secondary' }}>
            <Typography>No books yet.</Typography>
            {isAdmin && <Typography variant="body2" sx={{ mt: 1 }}>Click “Add book” to create the first one.</Typography>}
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'background.default' }}>
                  <TableCell sx={{ fontWeight: 700 }}>Title</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Author</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Genre</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Year</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {books.map((b) => {
                  const aId = idOf(b.author)
                  const gId = idOf(b.genre)
                  const aName = authorMap[aId]?.name || nameOf(b.author) || '—'
                  const gName = genreMap[gId]?.name || nameOf(b.genre) || '—'
                  return (
                    <TableRow key={b._id || b.id} hover data-testid={`book-row-${b._id || b.id}`}>
                      <TableCell sx={{ fontFamily: '"Fraunces", serif', fontWeight: 600 }}>{b.title}</TableCell>
                      <TableCell>{aName}</TableCell>
                      <TableCell><Chip label={gName} size="small" variant="outlined" /></TableCell>
                      <TableCell>{b.publishedYear || b.year || '—'}</TableCell>
                      <TableCell align="right">
                        {isAdmin ? (
                          <>
                            <Tooltip title="Edit">
                              <IconButton onClick={() => openEdit(b)} data-testid={`edit-book-${b._id || b.id}`}>
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Delete">
                              <IconButton onClick={() => onDelete(b)} data-testid={`delete-book-${b._id || b.id}`}>
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </>
                        ) : (
                          <Typography variant="caption" color="text.disabled">Read only</Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontFamily: '"Fraunces", serif' }}>{editing ? 'Edit book' : 'Add a new book'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} inputProps={{ 'data-testid': 'book-title-input' }} />
            <TextField select label="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} inputProps={{ 'data-testid': 'book-author-select' }}>
              <MenuItem value=""><em>None</em></MenuItem>
              {authors.map((a) => (<MenuItem key={a._id || a.id} value={a._id || a.id}>{a.name}</MenuItem>))}
            </TextField>
            <TextField select label="Genre" value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })} inputProps={{ 'data-testid': 'book-genre-select' }}>
              <MenuItem value=""><em>None</em></MenuItem>
              {genres.map((g) => (<MenuItem key={g._id || g.id} value={g._id || g.id}>{g.name}</MenuItem>))}
            </TextField>
            <TextField label="Published year" type="number" value={form.publishedYear} onChange={(e) => setForm({ ...form, publishedYear: e.target.value })} inputProps={{ 'data-testid': 'book-year-input' }} />
            <TextField label="Description" multiline minRows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} inputProps={{ 'data-testid': 'book-description-input' }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)} data-testid="book-dialog-cancel">Cancel</Button>
          <Button variant="contained" color="secondary" disabled={saving || !form.title} onClick={submit} data-testid="book-dialog-save">
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Create book'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

function unwrap(d) {
  if (Array.isArray(d)) return d
  if (Array.isArray(d?.data)) return d.data
  if (Array.isArray(d?.books)) return d.books
  if (Array.isArray(d?.authors)) return d.authors
  if (Array.isArray(d?.genres)) return d.genres
  if (Array.isArray(d?.results)) return d.results
  return []
}
function idOf(ref) {
  if (!ref) return ''
  if (typeof ref === 'string') return ref
  return ref._id || ref.id || ''
}
function nameOf(ref) {
  if (!ref || typeof ref === 'string') return ''
  return ref.name || ''
}
