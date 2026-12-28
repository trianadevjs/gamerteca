<script setup lang="ts">
import { colores, type Juego } from '~/data/juegos'

defineProps<{ juego: Juego }>()
defineEmits<{ abrir: [] }>()
</script>

<template>
  <div class="hueco">
    <button type="button" class="caja" :style="{ background: colores[juego.plataforma] }" @click="$emit('abrir')">
      <span>{{ juego.titulo }}</span>
    </button>
  </div>
</template>

<style scoped>
.hueco { height: 220px; padding-top: 12px; box-sizing: border-box; }
.caja {
  width: 64px; height: 190px; padding: 8px 0; border: 0; border-top: 12px solid #ffffff59; border-radius: 3px;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  color: #fff; font: 14px Alegreya, serif;
  transition: transform .18s, filter .18s, box-shadow .18s;
}
span { writing-mode: vertical-rl; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-height: 100%; }
:global(.estantes:has(.caja:hover) .caja), :global(.estantes:has(.caja:focus-visible) .caja) { filter: brightness(.65); }
:global(.estantes .hueco .caja:hover), :global(.estantes .hueco .caja:focus-visible) {
  filter: brightness(1.2); transform: translateY(-10px) scale(1.07);
  box-shadow: 0 10px 18px #000a; outline: 2px solid #ffd98a;
}
@media (prefers-reduced-motion: reduce) { .caja { transition: none; } }
</style>
