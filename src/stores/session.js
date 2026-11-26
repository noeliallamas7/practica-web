import { defineStore } from 'pinia'
import { ref } from 'vue'
import { setAudioMuted } from '../composables/useAudio'

export const useSessionStore = defineStore('session', () => {
  const isMuted = ref(false)
  const isStartMenuOpen = ref(false)

  function toggleMuted() {
    isMuted.value = !isMuted.value
    setAudioMuted(isMuted.value)
  }

  function toggleStartMenu() {
    isStartMenuOpen.value = !isStartMenuOpen.value
  }

  function closeStartMenu() {
    isStartMenuOpen.value = false
  }

  function resetSession() {
    isMuted.value = false
    isStartMenuOpen.value = false
    setAudioMuted(false)
  }

  return {
    closeStartMenu,
    isMuted,
    isStartMenuOpen,
    resetSession,
    toggleMuted,
    toggleStartMenu
  }
})
