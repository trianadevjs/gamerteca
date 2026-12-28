<script setup lang="ts">
import { colores, type Juego } from '~/data/juegos'

defineProps<{ juego: Juego }>()
defineEmits<{ cerrar: [] }>()

const dialogo = ref<HTMLDialogElement>()
onMounted(() => dialogo.value?.showModal())
</script>

<template>
  <dialog ref="dialogo" :aria-label="juego.titulo" @close="$emit('cerrar')" @click.self="dialogo?.close()">
    <div class="estuche" :style="{ background: colores[juego.plataforma] }">
      <div class="bandeja" aria-hidden="true">
        <div v-if="juego.plataforma === 'Xbox'" class="disco" />
        <div
          v-else-if="juego.plataforma.startsWith('Nintendo')"
          class="cartucho" :class="{ rojo: juego.plataforma === 'Nintendo Switch 2' }"
        />
      </div>
      <div class="ficha">
        <h2>{{ juego.titulo }}</h2>
        <dl>
          <dt>Plataforma</dt><dd>{{ juego.plataforma }}</dd>
          <dt>Horas jugadas</dt><dd>{{ juego.horas }} h</dd>
          <dt>Calificación</dt>
          <dd :aria-label="`${juego.calificacion} de 5`">{{ '★'.repeat(juego.calificacion) }}{{ '☆'.repeat(5 - juego.calificacion) }}</dd>
          <dt>Reseña</dt><dd>{{ juego.resena }}</dd>
        </dl>
        <button type="button" @click="dialogo?.close()">Cerrar caja</button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
dialog { border: 0; padding: 0; background: none; width: min(600px, 94vw); perspective: 1200px; }
dialog::backdrop { background: #000b; }
.estuche { display: flex; flex-wrap: wrap; padding: 12px; border-radius: 10px; }
.bandeja { flex: 1 1 180px; min-height: 200px; display: flex; align-items: center; justify-content: center; background: #d9dde1; }
.disco {
  width: 154px; height: 154px; border-radius: 50%;
  background: radial-gradient(circle, #d9dde1 0 18px, #8fa3b3 19px 40px, #aebdca 41px);
}
.cartucho {
  position: relative; width: 82px; height: 118px; background: #1c1c1e; border-radius: 6px 16px 6px 6px;
}
.cartucho::before { content: ''; position: absolute; inset: 18px 10px 24px; background: #f4f4f4; border-radius: 3px; }
.cartucho.rojo { background: #d5101c; }
.ficha {
  flex: 2 1 280px; padding: 24px; background: #f6ecd9; color: #2b1c10;
  transform-origin: left; animation: abrir .5s ease-out;
}
h2 { margin: 0 0 16px; }
dt { font-size: 14px; color: #6b4e35; }
dd { margin: 0 0 12px; font-size: 19px; }
button { padding: 10px 18px; font: inherit; cursor: pointer; }
@keyframes abrir { from { transform: rotateY(-90deg); } }
@media (prefers-reduced-motion: reduce) { .ficha { animation: none; } }
</style>
