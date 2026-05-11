import {
  Box, Typography, Button, Paper, Stack, Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Alert, CircularProgress, Card, CardContent, IconButton, Tooltip, Grid,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import LocalOfferIcon from '@mui/icons-material/LocalOffer'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'
import { useState, useEffect } from 'react'
const empty = { name: '', description: '' }

export default function Genres() {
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
      const { data } = await api.get('/genres')
      setItems(Array.isArray(data) ? data : data?.data || data?.genres || [])
    } catch (e) {
      setErr(e.response?.data?.message || e.message || 'Failed to load')
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const openCreate = () => { setEditing(null); setForm(empty); setOpen(true) }
  const openEdit = (it) => { setEditing(it); setForm({ name: it.name || '', description: it.description || '' }); setOpen(true) }

  const submit = async () => {
    setSaving(true)
    try {
      if (editing) await api.put(`/genres/${editing._id || editing.id}`, form)
      else await api.post('/genres', form)
      setOpen(false); await load()
    } catch (e) {
      setErr(e.response?.data?.message || e.response?.data?.error || e.message || 'Save failed')
    } finally { setSaving(false) }
  }

  const onDelete = async (it) => {
    if (!confirm(`Delete genre "${it.name}"?`)) return
    try { await api.delete(`/genres/${it._id || it.id}`); await load() }
    catch (e) { setErr(e.response?.data?.message || e.message || 'Delete failed') }
  }

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ sm: 'flex-end' }} spacing={2} sx={{ mb: 4 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.6rem' } }}>Genres</Typography>
        </Box>
        {isAdmin && (
          <Button variant="contained" color="secondary" startIcon={<AddIcon />} onClick={openCreate} data-testid="add-genre-btn">
            Add genre
          </Button>
        )}
      </Stack>

      {err && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setErr('')}>{err}</Alert>}

      {loading ? (
        <Box sx={{ p: 6, textAlign: 'center' }}><CircularProgress /></Box>
      ) : items.length === 0 ? (
        <Paper variant="outlined" sx={{ p: 6, textAlign: 'center', color: 'text.secondary' }}>No genres yet.</Paper>
      ) : (
        <Grid container spacing={2}>
          {items.map((it) => (
            <Grid item size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }} key={it._id || it.id}>
              <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 200ms ease, border-color 200ms ease', '&:hover': { transform: 'translateY(-2px)', borderColor: 'secondary.main' } }} data-testid={`genre-card-${it._id || it.id}`}>
                <CardContent sx={{ flex: 1 }}>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1, color: 'secondary.main' }}>
                    <LocalOfferIcon fontSize="small" />
                    <Typography variant="overline" sx={{ letterSpacing: 1.5 }}>genre</Typography>
                  </Stack>
                  <Typography variant="h5" sx={{ fontFamily: '"Fraunces", serif' }}>{it.name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    {it.description || 'No description provided.'}
                  </Typography>
                </CardContent>
                <Stack direction="row"
                  sx={{
                    p: 1,
                    borderTop: '1px solid',
                    borderColor: 'divider',
                    width: '100%',
                    justifyContent: 'flex-end'
                  }}>
                  {user && (
                    <Tooltip title="Edit">
                      <IconButton size="small" onClick={() => openEdit(it)} data-testid={`edit-genre-${it._id || it.id}`}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                  {isAdmin && (
                    <Tooltip title="Delete">
                      <IconButton size="small" onClick={() => onDelete(it)} data-testid={`delete-genre-${it._id || it.id}`}>
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  )}
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontFamily: '"Fraunces", serif' }}>{editing ? 'Edit genre' : 'Add a new genre'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField label="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} inputProps={{ 'data-testid': 'genre-name-input' }} />
            <TextField label="Description" multiline minRows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} inputProps={{ 'data-testid': 'genre-description-input' }} />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)} data-testid="genre-dialog-cancel">Cancel</Button>
          <Button variant="contained" color="secondary" disabled={saving || !form.name} onClick={submit} data-testid="genre-dialog-save">
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Create genre'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
