import { defineStore } from 'pinia'
import { ref } from 'vue'

const windowDetails = {
  'computer-window': { title: 'Centro de bienvenida', icon: 'bi-windows' },
  'internet-window': { title: 'Internet Explorer', icon: 'bi-globe2' },
  'documents-window': { title: 'Imágenes familiares', icon: 'bi-folder2-open' },
  'recycle-window': { title: 'Papelera', icon: 'bi-trash3' },
  'notepad-window': { title: 'Bloc de notas', icon: 'bi-file-earmark-text' },
  'paint-window': { title: 'Paint', icon: 'bi-palette' },
  'pictures-window': { title: 'Imágenes', icon: 'bi-images' },
  'music-window': { title: 'Música', icon: 'bi-music-note-beamed' },
  'control-panel-window': { title: 'Panel de control', icon: 'bi-gear' },
  'help-window': { title: 'Ayuda y soporte', icon: 'bi-question-circle' }
}

export const useWindowsStore = defineStore('windows', () => {
  const openWindows = ref([{
    id: 'computer-window',
    ...windowDetails['computer-window']
  }])
  const activeWindowId = ref('computer-window')

  function openWindow(id) {
    if (!openWindows.value.some((window) => window.id === id)) {
      openWindows.value.push({
        id,
        ...(windowDetails[id] ?? { title: id, icon: 'bi-window' })
      })
    }
    activeWindowId.value = id
  }

  function resetWindows() {
    openWindows.value = [{
      id: 'computer-window',
      ...windowDetails['computer-window']
    }]
    activeWindowId.value = 'computer-window'
  }

  return { activeWindowId, openWindow, openWindows, resetWindows }
})
