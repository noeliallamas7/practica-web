<template>
  <aside class="start-menu" id="start-menu" aria-label="Menú Inicio" v-show="session.isStartMenuOpen">
    <div class="menu-profile">
      <div class="profile-avatar" aria-hidden="true"><i class="bi bi-person-fill"></i></div>
      <div><strong>Usuario</strong><div class="small opacity-75">Sesión iniciada</div></div>
    </div>
    <div class="menu-body">
      <div class="menu-list">
        <button class="menu-link" type="button" @click="launchWindow('internet-window')"><i class="bi bi-globe2"></i> Internet Explorer</button>
        <button class="menu-link" type="button" @click="launchWindow('documents-window')"><i class="bi bi-folder2-open"></i> Imágenes familiares</button>
        <button class="menu-link" type="button" @click="launchWindow('computer-window')"><i class="bi bi-pc-display"></i> Equipo</button>
        <button class="menu-link" type="button" @click="launchWindow('recycle-window')"><i class="bi bi-trash3"></i> Papelera</button>
      </div>
      <div class="menu-list">
        <button class="menu-link" type="button" @click="launchWindow('pictures-window')"><i class="bi bi-images"></i> Imágenes</button>
        <button class="menu-link" type="button" @click="launchWindow('music-window')"><i class="bi bi-music-note-beamed"></i> Música</button>
        <button class="menu-link" type="button" @click="launchWindow('control-panel-window')"><i class="bi bi-gear"></i> Panel de control</button>
        <button class="menu-link" type="button" @click="launchWindow('help-window')"><i class="bi bi-question-circle"></i> Ayuda y soporte</button>
        <button class="menu-link" type="button" @click="launchWindow('notepad-window')"><i class="bi bi-file-earmark-text"></i> Bloc de notas</button>
        <button class="menu-link" type="button" @click="launchWindow('paint-window')"><i class="bi bi-palette"></i> Paint</button>
      </div>
    </div>
    <div class="menu-footer">
      <button id="restart-button" type="button" @click="restart"><i class="bi bi-arrow-clockwise" aria-hidden="true"></i> Reiniciar</button>
      <button id="power-button" type="button" @click="powerOff">⏻ &nbsp; Apagar equipo</button>
    </div>
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useSessionStore } from '../../stores/session'
import { useWindowsStore } from '../../stores/windows'

const emit = defineEmits(['power-off'])
const router = useRouter()
const session = useSessionStore()
const windows = useWindowsStore()

function launchWindow(id) {
  windows.openWindow(id)
  session.closeStartMenu()
}

function restart() {
  session.resetSession()
  windows.resetWindows()
  router.push({ name: 'boot' })
}

function powerOff() {
  session.closeStartMenu()
  emit('power-off')
}
</script>
