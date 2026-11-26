<template>
  <main class="desktop" aria-label="Escritorio de Windows 2000">
    <DesktopIcons />
    <section class="welcome-note" aria-label="Bienvenida">
      <div class="eyebrow">Tu espacio digital</div>
      <h1>{{ isPoweredOff ? 'Hasta pronto.' : 'Bienvenido.' }}</h1>
      <p>{{ isPoweredOff ? 'Puedes cerrar esta pestaña cuando quieras.' : 'Un escritorio para volver a los buenos tiempos.' }}</p>
    </section>
    <StartMenu @power-off="isPoweredOff = true" />
    <Taskbar />
  </main>
</template>

<script setup>
import { ref } from 'vue'
import DesktopIcons from '../components/desktop/DesktopIcons.vue'
import StartMenu from '../components/desktop/StartMenu.vue'
import Taskbar from '../components/desktop/Taskbar.vue'

const isPoweredOff = ref(false)
</script>
