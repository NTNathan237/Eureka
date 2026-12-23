const RAW_API_URL = import.meta.env.VITE_API_URL
if (import.meta.env.PROD && !RAW_API_URL) {
  throw new Error("VITE_API_URL manquante : à définir dans les variables Netlify.")
}
export const API_URL = RAW_API_URL || "http://localhost:3000"

const TIMEOUT_MS = 70_000       // abandon d'une requête après 70 s
const MESSAGE_REVEIL_MS = 5_000 // message affiché si pas de réponse après 5 s
const DELAIS = [2000, 4000, 8000]

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

// --- Écouteurs (un seul de chaque, branchés par l'UI) ---
let ecouteurReveil = null
export const onServerWaking = (fn) => {
  ecouteurReveil = fn
  return () => { ecouteurReveil = null }
}

let ecouteur401 = null
export const onUnauthorized = (fn) => {
  ecouteur401 = fn
  return () => { ecouteur401 = null }
}

let enAttente = 0 // nombre de requêtes qui ont déclenché le message de réveil
const dormir = (ms) => new Promise((r) => setTimeout(r, ms))

// Le serveur renvoie parfois du JSON, parfois du texte brut (res.sendStatus(200) → "OK")
async function lireCorps(res) {
  const texte = await res.text()
  try { return texte ? JSON.parse(texte) : null } catch { return texte }
}

export async function apiFetch(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase()
  const estGet = method === 'GET'
  // GET : 3 nouveaux essais. Les autres méthodes : 1 seul, et seulement sur une
  // vraie erreur réseau. Refaire un POST après un timeout peut créer un doublon.
  const maxEssais = estGet ? DELAIS.length : 1

  const token = localStorage.getItem('token')
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  if (token) headers.Authorization = `Bearer ${token}`

  let signale = false
  const minuteur = setTimeout(() => {
    signale = true
    enAttente++
    ecouteurReveil?.(true)
  }, MESSAGE_REVEIL_MS)

  try {
    for (let essai = 0; ; essai++) {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS)
      let res
      try {
        res = await fetch(`${API_URL}${path}`, { ...options, method, headers, signal: controller.signal })
      } catch (err) {
        if (err.name === 'AbortError') {
          throw new ApiError('Le serveur met trop de temps à répondre. Réessaie.', 0)
        }
        if (essai < maxEssais) { await dormir(DELAIS[essai]); continue }
        throw new ApiError('Impossible de joindre le serveur. Vérifie ta connexion.', 0)
      } finally {
        clearTimeout(timeout)
      }

      // 502/503/504 : Render n'est pas encore prêt, on réessaie (GET seulement)
      if (estGet && [502, 503, 504].includes(res.status) && essai < maxEssais) {
        await dormir(DELAIS[essai])
        continue
      }

      const corps = await lireCorps(res)
      if (!res.ok) {
        // 401 avec un token = session expirée. Sans token (page de login), c'est juste un mauvais mot de passe.
        if (res.status === 401 && token) ecouteur401?.()
        throw new ApiError(corps?.message || `Erreur ${res.status}`, res.status)
      }
      return corps
    }
  } finally {
    clearTimeout(minuteur)
    if (signale) {
      enAttente--
      if (enAttente === 0) ecouteurReveil?.(false)
    }
  }
}

// --- Fonctions de l'API ---
// "1,2,3" -> [1, 2, 3] (ignore les valeurs vides ou invalides)
export const parseTagIds = (chaine) =>
  String(chaine ?? '').split(',').map((t) => parseInt(t, 10)).filter(Number.isInteger)

const createTag = (data) =>
  apiFetch('/tag', { method: 'POST', body: JSON.stringify({ libelle: data.libelle }) })

const createProject = (data) =>
  apiFetch('/projet', {
    method: 'POST',
    body: JSON.stringify({
      titre: data.titre,
      description: data.description,
      tags: parseTagIds(data.tags),
      notes: data.notes,
      etat: data.etat,
    }),
  })

const getItem = (item) => apiFetch(`/${item}`)

const deleteItem = (id, item) => apiFetch(`/${item}/${id}`, { method: 'DELETE' })

const updateProjet = (id, data) =>
  apiFetch(`/projet/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ ...data, tags: parseTagIds(data.tags) }),
  })

const updateEtatProjet = (id, etat) =>
  apiFetch(`/projet/${id}/etat`, { method: 'PUT', body: JSON.stringify({ etat }) })

export { createTag, createProject, getItem, deleteItem, updateProjet, updateEtatProjet }