<template>
  <main v-if="!isPoweredOff" class="desktop" aria-label="Escritorio de Windows 2000">
    <DesktopIcons />
    <section class="welcome-note" aria-label="Bienvenida">
      <div class="eyebrow">Tu espacio digital</div>
      <h1>Bienvenido.</h1>
      <p>Un escritorio para volver a los buenos tiempos.</p>
    </section>
    <WindowFrame
      v-for="window in renderedWindows"
      :key="window.id"
      :title="window.title"
      :icon="window.icon"
      :z-index="window.zIndex"
      v-show="window.isOpen && !window.isMinimized && !window.isConnecting"
      @activate="windows.bringToFront(window.id)"
      @close="closeWindow(window.id)"
      @minimize="minimizeWindow(window.id)"
    >
      <component
        :is="windowContents[window.id]"
        @close="closeWindow(window.id)"
      />
    </WindowFrame>
    <ConnectionScreen
      v-if="showConnectionScreen"
      @connected="finishInternetConnection"
    />
    <ChatNotification
      v-if="showChatNotification"
      @close="closeChatNotification"
      @minimize="session.minimizeChatNotification"
    />
    <PopUpLayer v-if="showPopups" />
    <StartMenu @restart="restart" @power-off="powerOff" />
    <Taskbar />
  </main>
  <main v-else class="power-off-screen" aria-label="Equipo apagado">
    <h1>Ya puede apagar el equipo con seguridad</h1>
    <button type="button" @click="restart">Encender</button>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import DesktopIcons from '../components/desktop/DesktopIcons.vue'
import StartMenu from '../components/desktop/StartMenu.vue'
import Taskbar from '../components/desktop/Taskbar.vue'
import ChatNotification from '../components/internet/ChatNotification.vue'
import ConnectionScreen from '../components/internet/ConnectionScreen.vue'
import InternetExplorerWindow from '../components/internet/InternetExplorerWindow.vue'
import PopUpLayer from '../components/popups/PopUpLayer.vue'
import RecycleBinWindow from '../components/windows/RecycleBinWindow.vue'
import WelcomeWindow from '../components/windows/WelcomeWindow.vue'
import WindowFrame from '../components/windows/WindowFrame.vue'
import { useSessionStore } from '../stores/session'
import { usePopupsStore } from '../stores/popups'
import { useWindowsStore } from '../stores/windows'

const isPoweredOff = ref(false)
const session = useSessionStore()
const windows = useWindowsStore()
const popups = usePopupsStore()
const router = useRouter()
const windowContents = {
  'computer-window': WelcomeWindow,
  'internet-window': InternetExplorerWindow,
  'recycle-window': RecycleBinWindow
}
const renderedWindows = computed(() => windows.windowStates.filter((window) => windowContents[window.id]))
const internetWindow = computed(() => windows.windowStates.find((window) => window.id === 'internet-window'))
const showConnectionScreen = computed(() => internetWindow.value?.isOpen && internetWindow.value.isConnecting)
const showChatNotification = computed(() => (
  internetWindow.value?.isOpen
  && internetWindow.value.isConnected
  && !internetWindow.value.isMinimized
  && session.isChatNotificationVisible
))
const showPopups = computed(() => (
  internetWindow.value?.isOpen
  && internetWindow.value.isConnected
  && !internetWindow.value.isMinimized
))

function finishInternetConnection() {
  windows.finishConnection('internet-window')
  session.showChatNotification()
}

function closeWindow(id) {
  if (id === 'internet-window') {
    session.cancelInternetActivity()
    popups.cancelAll()
  }
  windows.closeWindow(id)
}

function minimizeWindow(id) {
  if (id === 'internet-window') {
    session.cancelInternetActivity()
    popups.cancelAll()
  }
  windows.minimizeWindow(id)
}

function closeChatNotification() {
  session.closeChatNotification()
  popups.showFeaturedDating()
}

function resetDesktop() {
  session.resetSession()
  windows.resetWindows()
  popups.resetPopups()
}

function restart() {
  resetDesktop()
  isPoweredOff.value = false
  router.push({ name: 'boot' })
}

function powerOff() {
  resetDesktop()
  isPoweredOff.value = true
}
</script>
