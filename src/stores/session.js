import { defineStore } from 'pinia'
import { ref } from 'vue'
import { playMessengerSound, setAudioMuted } from '../composables/useAudio'
import { girlfriendMessages } from '../data/girlfriendMessages'

export const useSessionStore = defineStore('session', () => {
  const isMuted = ref(false)
  const isStartMenuOpen = ref(false)
  const currentMessageIndex = ref(0)
  const replyPending = ref(false)
  const finalReached = ref(false)
  const sentMessages = ref([])
  const draftText = ref('')
  const sendStatus = ref('')
  const isChatNotificationVisible = ref(false)
  const isChatNotificationMinimized = ref(false)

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

  function submitReply(message) {
    const text = message.trim()
    if (!text || replyPending.value || finalReached.value) return false

    sentMessages.value.push(text)
    const currentDraft = draftText.value.trimEnd()
    draftText.value = `${currentDraft}${currentDraft ? '\n\n' : ''}Tú: ${text}`
    sendStatus.value = 'No se pudo enviar el mensaje.'
    replyPending.value = true
    return true
  }

  function advanceMessage() {
    if (finalReached.value) return
    const previousMessageIndex = currentMessageIndex.value
    currentMessageIndex.value = Math.min(currentMessageIndex.value + 1, girlfriendMessages.length - 1)
    replyPending.value = false
    finalReached.value = currentMessageIndex.value === girlfriendMessages.length - 1
    if (currentMessageIndex.value !== previousMessageIndex) playMessengerSound()
  }

  function cancelInternetActivity() {
    replyPending.value = false
    isChatNotificationVisible.value = false
    isChatNotificationMinimized.value = false
  }

  function showChatNotification() {
    isChatNotificationVisible.value = true
    isChatNotificationMinimized.value = false
    playMessengerSound()
  }

  function minimizeChatNotification() {
    isChatNotificationVisible.value = false
    isChatNotificationMinimized.value = true
  }

  function closeChatNotification() {
    isChatNotificationVisible.value = false
    isChatNotificationMinimized.value = false
  }

  function restoreChatNotification() {
    isChatNotificationVisible.value = true
    isChatNotificationMinimized.value = false
  }

  function resetConversation() {
    currentMessageIndex.value = 0
    replyPending.value = false
    finalReached.value = false
    sentMessages.value = []
    draftText.value = ''
    sendStatus.value = ''
    closeChatNotification()
  }

  function resetSession() {
    isMuted.value = false
    isStartMenuOpen.value = false
    resetConversation()
    setAudioMuted(false)
  }

  return {
    advanceMessage,
    cancelInternetActivity,
    closeChatNotification,
    closeStartMenu,
    currentMessageIndex,
    draftText,
    finalReached,
    isMuted,
    isStartMenuOpen,
    isChatNotificationMinimized,
    isChatNotificationVisible,
    minimizeChatNotification,
    replyPending,
    restoreChatNotification,
    sendStatus,
    sentMessages,
    showChatNotification,
    resetSession,
    submitReply,
    toggleMuted,
    toggleStartMenu
  }
})
