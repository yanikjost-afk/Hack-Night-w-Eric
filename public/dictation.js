export function addDescriptionDictation(dialog) {
  const field = dialog.querySelector('#member-description')
  const button = dialog.querySelector('#dictate-description')
  const language = dialog.querySelector('#dictation-language')
  const label = dialog.querySelector('#dictation-label')
  const status = dialog.querySelector('#dictation-status')
  const save = dialog.querySelector('button[type="submit"]')
  const SpeechRecognition = window.SpeechRecognition ?? window.webkitSpeechRecognition
  let active

  function resetControls() {
    label.textContent = 'Dictate'
    button.setAttribute('aria-pressed', 'false')
    button.disabled = !SpeechRecognition
    language.disabled = !SpeechRecognition
    save.disabled = false
  }

  function reset() {
    const recognition = active
    active = undefined
    recognition?.abort()
    resetControls()
    status.textContent = SpeechRecognition ? '' : 'Dictation is unavailable in this browser. You can type instead.'
  }

  if (!SpeechRecognition) {
    reset()
    return reset
  }

  button.addEventListener('click', () => {
    if (active) {
      button.disabled = true
      status.textContent = 'Finishing transcription…'
      active.stop()
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = language.value
    recognition.interimResults = true
    recognition.continuous = false
    active = recognition
    label.textContent = 'Stop'
    button.setAttribute('aria-pressed', 'true')
    language.disabled = true
    save.disabled = true
    status.textContent = 'Starting microphone…'

    recognition.onstart = () => {
      if (active === recognition) status.textContent = 'Listening…'
    }
    recognition.onresult = event => {
      if (active !== recognition) return
      const finals = []
      const interim = []
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        const target = result.isFinal ? finals : interim
        target.push(result[0].transcript.trim())
      }
      if (finals.length) {
        const combined = [field.value.trim(), ...finals].filter(Boolean).join(' ')
        field.value = combined.slice(0, field.maxLength)
        if (combined.length >= field.maxLength) {
          status.textContent = 'Description limit reached.'
          recognition.stop()
          return
        }
      }
      status.textContent = interim.join(' ') || 'Listening…'
    }
    recognition.onerror = event => {
      if (active !== recognition) return
      status.textContent = {
        'not-allowed': 'Microphone access was blocked. Allow it or type the description.',
        'audio-capture': 'No microphone was available. You can type the description.',
        'no-speech': 'No speech detected. Tap Dictate to try again.',
        network: 'The speech service is unavailable. You can type the description.',
      }[event.error] ?? 'Dictation stopped. You can type or try again.'
    }
    recognition.onend = () => {
      if (active !== recognition) return
      active = undefined
      resetControls()
      if (['Listening…', 'Starting microphone…', 'Finishing transcription…'].includes(status.textContent)) status.textContent = ''
    }
    try {
      recognition.start()
    } catch {
      reset()
      status.textContent = 'The microphone could not start. You can type the description.'
    }
  })
  dialog.addEventListener('close', reset)
  return reset
}
