
import {
  Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Stack, Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  Alert, CircularProgress, Tooltip,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { useState,useEffect,useMemo } from 'react'
const empty = { name: '', bio: '' }

export default function Authors() {
  const { user, isAdmin } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState('')
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [saving, setSaving] = useState(false)

  const load = async () => {
    setLoading(true); setErr('')
    try {
      const { data } = await api.get('/authors')
      setItems(Array.isArray(data) ? data : data?.data || data?.authors || [])
    } catch (e) {
      setErr(e.response?.data?.message || e.message || 'Failed to load')
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const openCreate = () => { setEditing(null); setForm(empty); setOpen(true) }
  const openEdit = (it) => { setEditing(it); setForm({ name: it.name || '', bio: it.bio || '' }); setOpen(true) }

  const submit = async () => {
    setSaving(true)
    try {
      if (editing) await api.put(`/authors/${editing._id || editing.id}`, form)
      else await api.post('/authors', form)
      setOpen(false); await load()
    } catch (e) {
      setErr(e.response?.data?.message || e.response?.data?.error || e.message || 'Save failed')
    } finally { setSaving(false) }
  }

  const onDelete = async (it) => {
    if (!confirm(`Delete author "${it.name}"?`)) return
    try { await api.delete(`/authors/${it._id || it.id}`); await load() }
    catch (e) { setErr(e.response?.data?.message || e.message || 'Delete failed') }
  }

  const canCreate = isAdmin
  const canDelete = isAdmin
  const canEdit = !!user

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'flex-end' }} spacing={2} sx={{ mb: 4 }}>
        <Box>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 2 }}>The makers</Typography>
          <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.6rem' } }}>Authors</Typography>
          <Typography variant="body2" color="text.secondary">Voices behind the volumes.</Typography>
        </Box>
        {canCreate && (
          <Button variant="contained" color="secondary" startIcon={<AddIcon />} onClick={openCreate} data-testid="add-author-btn">
            Add author
          </Button>
        )}
      </Stack>

      {err && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setErr('')}>{err}</Alert>}

      <Paper variant="outlined">
        {loading ? (
          <Box sx={{ p: 6, textAlign: 'center' }}><CircularProgress /></Box>
        ) : items.length === 0 ? (
          <Box sx={{ p: 6, textAlign: 'center', color: 'text.secondary' }}>No authors yet.</Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'background.default' }}>
                  <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Bio</TableCell>
                  <TableCell sx={{ fontWeight: 700 }} align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {items.map((it) => (
                  <TableRow key={it._id || it.id} hover data-testid={`author-row-${it._id || it.id}`}>
                    <TableCell sx={{ fontFamily: '"Fraunces", serif', fontWeight: 600 }}>{it.name}</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>{(it.bio || '—').slice(0, 140)}</TableCell>
                    <TableCell align="right">
                      {canEdit && (
                        <Tooltip title="Edit">
                          <IconButton onClick={() => openEdit(it)} data-testid={`edit-author-${it._id || it.id}`}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                      {canDelete && (
                        <Tooltip title="Delete">
                          <IconButton onClick={() => onDelete(it)} data-testid={`delete-author-${it._id || it.id}`}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontFamily: '"Fraunces", serif' }}>{editing ? 'Edit author' : 'Add a new author'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} inputProps={{ 'data-testid': 'author-name-input' }} />
            <TextField label="Bio" multiline minRows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} inputProps={{ 'data-testid': 'author-bio-input' }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)} data-testid="author-dialog-cancel">Cancel</Button>
          <Button variant="contained" color="secondary" disabled={saving || !form.name} onClick={submit} data-testid="author-dialog-save">
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Create author'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
