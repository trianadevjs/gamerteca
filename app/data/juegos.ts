export type Plataforma = 'Steam' | 'Xbox' | 'Nintendo Switch' | 'Nintendo Switch 2'

export interface Juego {
  id: number
  titulo: string
  plataforma: Plataforma
  horas: number
  calificacion: number // de 1 a 5
  resena: string
}

export const colores: Record<Plataforma, string> = {
  'Steam': '#1b4b72',
  'Xbox': '#0f6e0f',
  'Nintendo Switch': '#b5000e',
  'Nintendo Switch 2': '#7d0a14',
}

// Datos de ejemplo: reemplázalos con tu colección
export const juegos: Juego[] = [
  { id: 1, titulo: 'Hollow Knight', plataforma: 'Steam', horas: 42, calificacion: 5, resena: 'Mapa enorme y combate preciso.' },
  { id: 2, titulo: 'Hades', plataforma: 'Steam', horas: 65, calificacion: 5, resena: 'Cada intento se siente distinto.' },
  { id: 3, titulo: 'Stardew Valley', plataforma: 'Steam', horas: 120, calificacion: 4, resena: 'Perfecto para relajarse.' },
  { id: 4, titulo: 'Halo Infinite', plataforma: 'Xbox', horas: 18, calificacion: 3, resena: 'Buen multijugador.' },
  { id: 5, titulo: 'Forza Horizon 5', plataforma: 'Xbox', horas: 37, calificacion: 4, resena: 'Conducir por México es un gusto.' },
  { id: 6, titulo: 'Metroid Dread', plataforma: 'Nintendo Switch', horas: 12, calificacion: 4, resena: 'Tenso y muy ágil.' },
  { id: 7, titulo: 'Super Mario Odyssey', plataforma: 'Nintendo Switch', horas: 30, calificacion: 5, resena: 'Pura creatividad.' },
  { id: 8, titulo: 'Celeste', plataforma: 'Nintendo Switch', horas: 15, calificacion: 5, resena: 'Difícil, pero siempre justo.' },
  { id: 9, titulo: 'Mario Kart World', plataforma: 'Nintendo Switch 2', horas: 20, calificacion: 4, resena: 'Carreras muy divertidas en grupo.' },
]
