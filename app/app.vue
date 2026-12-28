<script setup lang="ts">
import { juegos, type Juego } from '~/data/juegos';

const seleccionado = ref<Juego | null>(null)

useHead({
  title: 'Gamerteca',
  htmlAttrs: { lang: 'es' },
  link: [
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Alegreya:wght@400;700&display=swap' },
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },],
})
</script>

<template>
  <main>
    <h1>Gamerteca</h1>
    <div class="estantes">
      <CajaJuego v-for="juego in juegos" :key="juego.id" :juego="juego" @abrir="seleccionado = juego" />
    </div>
    <FichaJuego v-if="seleccionado" :juego="seleccionado" @cerrar="seleccionado = null" />
  </main>
</template>

<style>
body {
  margin: 0;
  min-height: 100vh;
  background: #3a2415;
  color: #f6e3c3;
  font-family: Alegreya, serif;
}

main {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 16px;
}

/* Cada fila mide 220px: 202 para la caja y 18 para la tabla */
.estantes {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  column-gap: 8px;
  padding: 0 16px;
  min-height: 660px;
  background: repeating-linear-gradient(transparent 0 202px, #a9713f 202px 220px);
}
</style>
