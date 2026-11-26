export const popupSoundEffects = [
  { name: "ding", type: "sine", frequencies: [1046, 1318], noteInterval: 0.1, duration: 0.32, gain: 0.035 },
  { name: "error", type: "sawtooth", frequencies: [190, 110], noteInterval: 0.09, duration: 0.28, gain: 0.025 },
  { name: "beep", type: "sine", frequencies: [988], noteInterval: 0, duration: 0.075, gain: 0.035 },
  { name: "click", type: "square", frequencies: [1450], noteInterval: 0, duration: 0.028, gain: 0.02 },
  { name: "alert", type: "triangle", frequencies: [880, 660, 880], noteInterval: 0.1, duration: 0.34, gain: 0.03 }
]

export const antivirusSoundEffects = {
  scan: { type: "triangle", frequencies: [620, 390], interval: 0.14, duration: 0.32 },
  security: { type: "sine", frequencies: [280, 560, 840], interval: 0.08, duration: 0.36 },
  toast: { type: "sine", frequencies: [1047, 784], interval: 0.11, duration: 0.29 },
  install: { type: "square", frequencies: [330, 440, 554], interval: 0.1, duration: 0.34 },
  novia: { type: "sawtooth", frequencies: [720, 490, 260], interval: 0.09, duration: 0.35 }
}

export const messengerSoundEffect = {
  type: "sine",
  frequencies: [740, 988],
  noteInterval: 0.12,
  duration: 0.35,
  gain: 0.12
}

export default popupSoundEffects