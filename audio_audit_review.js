(() => {
  const MANIFEST_URL = './assets/audio-candidates/candidates-manifest.json'
  const INVENTORY_URL = './assets/audio-candidates/full-inventory.json'
  const CANDIDATES_STORAGE_PREFIX = 'fishsim.audioAuditReview.v1'
  const INVENTORY_STORAGE_KEY = 'fishsim.audioAuditInventory.v1'
  const VOLUME_STORAGE_KEY = 'fishsim.audioAuditReview.v1:volume'
  const RARITY_ORDER = ['common', 'rare', 'exotic', 'legendary', 'mythic', 'ancient', 'abyssal']

  const manifestMetaEl = document.getElementById('manifest-meta')
  const tabsBarEl = document.getElementById('tabs-bar')
  const statusBannerEl = document.getElementById('status-banner')
  const approvedStripEl = document.getElementById('approved-strip')
  const groupsGridEl = document.getElementById('groups-grid')
  const escalationBarEl = document.getElementById('escalation-bar')
  const escalationStatusEl = document.getElementById('escalation-status')
  const escalationSourceEl = document.getElementById('escalation-source')
  const playEscalationBtn = document.getElementById('play-escalation-btn')
  const inventoryToolbarEl = document.getElementById('inventory-toolbar')
  const filterChipsEl = document.getElementById('filter-chips')
  const inventorySearchEl = document.getElementById('inventory-search')
  const volumeSliderEl = document.getElementById('master-volume')
  const volumeValEl = document.getElementById('master-volume-val')
  const stopAllBtn = document.getElementById('stop-all-btn')
  const progressLabelEl = document.getElementById('progress-label')
  const summaryPreviewEl = document.getElementById('summary-preview')
  const copyFeedbackEl = document.getElementById('copy-feedback')
  const copyBtn = document.getElementById('copy-btn')
  const resetBtn = document.getElementById('reset-btn')
  const fallbackCopyEl = document.getElementById('fallback-copy')
  const fallbackCopyTextEl = document.getElementById('fallback-copy-text')

  let manifest = null
  let inventory = null
  let activeTab = 'candidates'
  let inventoryFilter = 'all'
  let inventorySearch = ''
  let biteGroups = []

  let candidatesStorageKey = CANDIDATES_STORAGE_PREFIX
  let candidatesState = loadJsonState(CANDIDATES_STORAGE_PREFIX)
  let inventoryState = loadJsonState(INVENTORY_STORAGE_KEY)
  let loopState = {}

  let activeAudio = null
  let pairSecondAudio = null
  let pairTimer = 0
  let activeKey = null
  let activeProgressEl = null
  let activeCardEl = null
  let activeBtnEl = null
  let activeCandidateBoxEl = null
  let progressRaf = 0
  let escalationToken = 0
  let isEscalating = false

  function loadStoredVolume() {
    try {
      const raw = localStorage.getItem(VOLUME_STORAGE_KEY)
      if (raw !== null) {
        const n = Number(raw)
        if (Number.isFinite(n)) return Math.max(0, Math.min(100, n))
      }
    } catch {
      // Ignore storage errors
    }
    return 80
  }

  function saveStoredVolume(vol) {
    try {
      localStorage.setItem(VOLUME_STORAGE_KEY, String(vol))
    } catch {
      // Ignore storage errors
    }
  }

  function loadJsonState(key) {
    try {
      const raw = localStorage.getItem(key)
      if (!raw) return { choices: {}, comments: {} }
      const parsed = JSON.parse(raw)
      return {
        choices: parsed.choices && typeof parsed.choices === 'object' ? parsed.choices : {},
        comments: parsed.comments && typeof parsed.comments === 'object' ? parsed.comments : {},
      }
    } catch {
      return { choices: {}, comments: {} }
    }
  }

  function persistCandidatesState() {
    try {
      localStorage.setItem(candidatesStorageKey, JSON.stringify(candidatesState))
    } catch {
      // Ignore storage quota errors
    }
  }

  function persistInventoryState() {
    try {
      localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(inventoryState))
    } catch {
      // Ignore storage quota errors
    }
  }

  function getMasterVolume() {
    return Math.max(0, Math.min(1, Number(volumeSliderEl.value) / 100))
  }

  function normalizeAssetUrl(path) {
    if (!path) return ''
    if (/^https?:\/\//i.test(path) || path.startsWith('./') || path.startsWith('/')) return path
    return './' + path
  }

  function formatDuration(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return '...'
    if (sec < 10) return sec.toFixed(2) + 's'
    return sec.toFixed(1) + 's'
  }

  function stopAllAudio(cancelEscalation = true) {
    if (cancelEscalation) {
      escalationToken++
      if (isEscalating) {
        isEscalating = false
        playEscalationBtn.textContent = 'Alle Seltenheiten nacheinander abspielen'
        escalationStatusEl.textContent = 'Spielt alle Anbiss-Seltenheiten nacheinander ab, um die Steigerung zu pruefen.'
      }
    }
    if (pairTimer) {
      clearTimeout(pairTimer)
      pairTimer = 0
    }
    if (pairSecondAudio) {
      try {
        pairSecondAudio.pause()
        pairSecondAudio.currentTime = 0
        pairSecondAudio.src = ''
      } catch {
        // Ignore cleanup errors
      }
      pairSecondAudio = null
    }
    if (progressRaf) {
      cancelAnimationFrame(progressRaf)
      progressRaf = 0
    }
    if (activeAudio) {
      try {
        activeAudio.pause()
        activeAudio.currentTime = 0
        activeAudio.src = ''
      } catch {
        // Ignore cleanup errors
      }
      activeAudio = null
    }
    if (activeBtnEl) {
      activeBtnEl.classList.remove('is-playing')
      const labelSpan = activeBtnEl.querySelector('.play-btn-text')
      if (labelSpan && activeBtnEl.dataset.idleLabel) {
        labelSpan.textContent = activeBtnEl.dataset.idleLabel
      }
      activeBtnEl = null
    }
    if (activeCandidateBoxEl) {
      activeCandidateBoxEl.classList.remove('is-playing')
      activeCandidateBoxEl = null
    }
    if (activeCardEl) {
      activeCardEl.classList.remove('is-playing-card')
      activeCardEl = null
    }
    if (activeProgressEl) {
      activeProgressEl.style.width = '0%'
      activeProgressEl = null
    }
    activeKey = null
  }

  function playTrack({ key, url, loop, btnEl, cardEl, candidateBoxEl, progressEl, errorEl, onEnded }) {
    if (activeKey === key) {
      stopAllAudio(true)
      return
    }
    stopAllAudio(false)

    if (errorEl) {
      errorEl.textContent = ''
      errorEl.classList.remove('is-visible')
    }

    const audio = new Audio(normalizeAssetUrl(url))
    audio.loop = Boolean(loop)
    audio.volume = getMasterVolume()

    activeAudio = audio
    activeKey = key
    activeBtnEl = btnEl || null
    activeCardEl = cardEl || null
    activeCandidateBoxEl = candidateBoxEl || null
    activeProgressEl = progressEl || null

    if (activeBtnEl) {
      activeBtnEl.classList.add('is-playing')
      const labelSpan = activeBtnEl.querySelector('.play-btn-text')
      if (labelSpan) labelSpan.textContent = 'Stopp'
    }
    if (activeCandidateBoxEl) activeCandidateBoxEl.classList.add('is-playing')
    if (activeCardEl) activeCardEl.classList.add('is-playing-card')

    const tickProgress = () => {
      if (activeAudio !== audio) return
      if (activeProgressEl && Number.isFinite(audio.duration) && audio.duration > 0) {
        const pct = Math.min(100, (audio.currentTime / audio.duration) * 100)
        activeProgressEl.style.width = pct.toFixed(1) + '%'
      }
      progressRaf = requestAnimationFrame(tickProgress)
    }

    audio.addEventListener('ended', () => {
      if (activeAudio !== audio) return
      stopAllAudio(false)
      if (typeof onEnded === 'function') onEnded()
    })

    audio.addEventListener('error', () => {
      if (activeAudio !== audio) return
      stopAllAudio(false)
      if (errorEl) {
        errorEl.textContent = 'Datei konnte nicht geladen werden: ' + url
        errorEl.classList.add('is-visible')
      }
      if (typeof onEnded === 'function') onEnded()
    })

    audio.play().then(() => {
      if (activeAudio === audio) {
        progressRaf = requestAnimationFrame(tickProgress)
      }
    }).catch(err => {
      if (activeAudio !== audio) return
      stopAllAudio(false)
      if (errorEl) {
        errorEl.textContent = 'Wiedergabe fehlgeschlagen: ' + (err && err.message ? err.message : String(err))
        errorEl.classList.add('is-visible')
      }
      if (typeof onEnded === 'function') onEnded()
    })
  }

  function playPairSequence({ key, biteUrl, perfectUrl, btnEl, cardEl }) {
    if (activeKey === key) {
      stopAllAudio(true)
      return
    }
    stopAllAudio(true)

    const biteAudio = new Audio(normalizeAssetUrl(biteUrl))
    biteAudio.volume = getMasterVolume()
    activeAudio = biteAudio
    activeKey = key
    activeBtnEl = btnEl || null
    activeCardEl = cardEl || null

    if (activeBtnEl) {
      activeBtnEl.classList.add('is-playing')
      const labelSpan = activeBtnEl.querySelector('.play-btn-text')
      if (labelSpan) labelSpan.textContent = 'Stopp (1. Biss...)'
    }
    if (activeCardEl) activeCardEl.classList.add('is-playing-card')

    biteAudio.play().then(() => {
      if (activeKey !== key) return
      pairTimer = setTimeout(() => {
        pairTimer = 0
        if (activeKey !== key) return
        const perfAudio = new Audio(normalizeAssetUrl(perfectUrl))
        perfAudio.volume = getMasterVolume()
        pairSecondAudio = perfAudio
        if (activeBtnEl) {
          const labelSpan = activeBtnEl.querySelector('.play-btn-text')
          if (labelSpan) labelSpan.textContent = 'Stopp (2. Perfect!)'
        }
        perfAudio.addEventListener('ended', () => {
          if (activeKey === key) stopAllAudio(false)
        }, { once: true })
        perfAudio.addEventListener('error', () => {
          if (activeKey === key) stopAllAudio(false)
        }, { once: true })
        perfAudio.play().catch(() => {
          if (activeKey === key) stopAllAudio(false)
        })
      }, 850)
    }).catch(() => {
      if (activeKey === key) stopAllAudio(false)
    })
  }

  function probeDuration(url, pillEl) {
    if (!url || !pillEl) return
    const probe = new Audio()
    probe.preload = 'metadata'
    probe.addEventListener('loadedmetadata', () => {
      pillEl.textContent = formatDuration(probe.duration)
    }, { once: true })
    probe.addEventListener('error', () => {
      pillEl.textContent = 'fehlt'
    }, { once: true })
    probe.src = normalizeAssetUrl(url)
  }

  function detectBiteGroups(groups) {
    const matched = []
    for (const rarity of RARITY_ORDER) {
      const found = groups.find(g => {
        const hay = ((g.id || '') + ' ' + (g.title || '') + ' ' + (g.currentPath || '')).toLowerCase()
        if (rarity === 'common') {
          return hay.includes('common') || hay.includes('c10_bite_standard_01') || (g.id || '').toLowerCase() === 'c10_common'
        }
        return hay.includes(rarity)
      })
      if (found && !matched.includes(found)) {
        matched.push(found)
      }
    }
    return matched
  }

  function getAllInventoryItems() {
    if (!inventory || !Array.isArray(inventory.categories)) return []
    const out = []
    for (const cat of inventory.categories) {
      for (const item of cat.items || []) {
        out.push(item)
      }
    }
    return out
  }

  function buildApprovalSummary() {
    const sections = []

    if (manifest && Array.isArray(manifest.groups)) {
      const parts = []
      const commentLines = []
      for (const group of manifest.groups) {
        const choice = candidatesState.choices[group.id]
        if (choice) parts.push(group.id + ': ' + choice)
        const comment = (candidatesState.comments[group.id] || '').trim()
        if (comment) commentLines.push('- ' + group.id + ': ' + comment)
      }
      if (parts.length || commentLines.length) {
        let block = '=== Runde 2 (Problem-Sounds) ===\n'
        block += parts.length ? parts.join(' | ') : '(noch keine Auswahl)'
        if (commentLines.length) block += '\nKommentare:\n' + commentLines.join('\n')
        sections.push(block)
      }
    }

    const allInv = getAllInventoryItems()
    let okCount = 0
    const redoLines = []
    const okCommentLines = []
    for (const item of allInv) {
      const verdict = inventoryState.choices[item.id]
      const comment = (inventoryState.comments[item.id] || '').trim()
      if (verdict === 'ok') {
        okCount++
        if (comment) okCommentLines.push('- ' + item.id + ' (' + item.title + '): ' + comment)
      } else if (verdict === 'redo') {
        redoLines.push('- ' + item.id + ' (' + item.title + ')' + (comment ? ': ' + comment : ''))
      }
    }
    if (okCount > 0 || redoLines.length > 0 || okCommentLines.length > 0) {
      let block = '=== Komplett-Inventar ===\n'
      block += 'Als Passt bestaetigt: ' + okCount + ' / ' + allInv.length
      if (redoLines.length) {
        block += '\nNeu machen (' + redoLines.length + '):\n' + redoLines.join('\n')
      }
      if (okCommentLines.length) {
        block += '\nHinweise zu Passt-Sounds:\n' + okCommentLines.join('\n')
      }
      sections.push(block)
    }

    return sections.join('\n\n')
  }

  function updateFooter() {
    const candTotal = manifest && Array.isArray(manifest.groups) ? manifest.groups.length : 0
    let candDone = 0
    const shortCand = []
    if (manifest && Array.isArray(manifest.groups)) {
      for (const g of manifest.groups) {
        const c = candidatesState.choices[g.id]
        if (c) {
          candDone++
          shortCand.push(g.id + ': ' + c)
        }
      }
    }

    const allInv = getAllInventoryItems()
    let invOk = 0
    let invRedo = 0
    for (const it of allInv) {
      const v = inventoryState.choices[it.id]
      if (v === 'ok') invOk++
      else if (v === 'redo') invRedo++
    }

    progressLabelEl.textContent =
      'Runde 2: ' + candDone + '/' + candTotal +
      ' | Inventar: ' + invOk + ' Passt, ' + invRedo + ' Neu machen'

    if (shortCand.length) {
      summaryPreviewEl.textContent = shortCand.join(' | ')
    } else if (invRedo > 0 || invOk > 0) {
      summaryPreviewEl.textContent = invRedo + ' zum Neu-Machen markiert, ' + invOk + ' als Passt bestaetigt.'
    } else {
      summaryPreviewEl.textContent = 'Noch keine Auswahl getroffen.'
    }

    resetBtn.textContent = activeTab === 'candidates' ? 'Runde 2 zuruecksetzen' : 'Inventar zuruecksetzen'
  }

  function renderTabs() {
    tabsBarEl.replaceChildren()

    const candCount = manifest && Array.isArray(manifest.groups) ? manifest.groups.length : 0
    const candTab = document.createElement('button')
    candTab.type = 'button'
    candTab.className = 'tab-btn' + (activeTab === 'candidates' ? ' is-active' : '')
    candTab.append(document.createTextNode('Runde 2 - Problem-Sounds'))
    const candBadge = document.createElement('span')
    candBadge.className = 'tab-count'
    candBadge.textContent = String(candCount)
    candTab.append(candBadge)
    candTab.addEventListener('click', () => {
      if (activeTab === 'candidates') return
      stopAllAudio(true)
      activeTab = 'candidates'
      renderTabs()
      renderActiveView()
    })
    tabsBarEl.append(candTab)

    if (inventory && Array.isArray(inventory.categories)) {
      for (const cat of inventory.categories) {
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.className = 'tab-btn' + (activeTab === cat.id ? ' is-active' : '')
        btn.append(document.createTextNode(cat.label))

        const countSpan = document.createElement('span')
        countSpan.className = 'tab-count'
        countSpan.textContent = String(cat.fileCount || (cat.items ? cat.items.length : 0))
        btn.append(countSpan)

        const redoInCat = (cat.items || []).filter(it => inventoryState.choices[it.id] === 'redo').length
        if (redoInCat > 0) {
          const redoSpan = document.createElement('span')
          redoSpan.className = 'tab-redo-badge'
          redoSpan.textContent = redoInCat + ' Neu'
          btn.append(redoSpan)
        }

        btn.addEventListener('click', () => {
          if (activeTab === cat.id) return
          stopAllAudio(true)
          activeTab = cat.id
          renderTabs()
          renderActiveView()
        })
        tabsBarEl.append(btn)
      }
    }
  }

  function showStatus(message, showReload) {
    statusBannerEl.replaceChildren()
    const span = document.createElement('span')
    span.textContent = message
    statusBannerEl.append(span)
    if (showReload) {
      const reloadBtn = document.createElement('button')
      reloadBtn.type = 'button'
      reloadBtn.textContent = 'Neu laden'
      reloadBtn.addEventListener('click', () => void loadAll())
      statusBannerEl.append(reloadBtn)
    }
    statusBannerEl.classList.remove('is-hidden')
  }

  function hideStatus() {
    statusBannerEl.classList.add('is-hidden')
  }

  function renderApprovedStrip() {
    approvedStripEl.replaceChildren()
    if (activeTab !== 'candidates' || !manifest || !Array.isArray(manifest.approvedRound1) || !manifest.approvedRound1.length) {
      approvedStripEl.classList.remove('is-visible')
      return
    }
    const label = document.createElement('strong')
    label.textContent = 'Runde 1 bereits freigegeben und im Spiel uebernommen:'
    approvedStripEl.append(label)
    for (const entry of manifest.approvedRound1) {
      const pill = document.createElement('span')
      pill.className = 'approved-pill'
      pill.textContent = 'Freigegeben: ' + entry
      approvedStripEl.append(pill)
    }
    approvedStripEl.classList.add('is-visible')
  }

  function renderCandidatesView() {
    inventoryToolbarEl.classList.remove('is-visible')
    renderApprovedStrip()
    groupsGridEl.replaceChildren()

    if (!manifest || !Array.isArray(manifest.groups) || !manifest.groups.length) {
      showStatus('Das Kandidaten-Manifest enthaelt noch keine Gruppen.', true)
      escalationBarEl.classList.remove('is-visible')
      updateFooter()
      return
    }

    hideStatus()
    biteGroups = detectBiteGroups(manifest.groups)
    escalationBarEl.classList.toggle('is-visible', biteGroups.length >= 2)

    for (const group of manifest.groups) {
      if (typeof loopState[group.id] !== 'boolean') {
        loopState[group.id] = group.mode === 'loop'
      }

      const card = document.createElement('article')
      card.className = 'group-card'
      card.dataset.groupId = group.id

      const header = document.createElement('div')
      header.className = 'group-header'

      const titleWrap = document.createElement('div')
      titleWrap.className = 'group-title-wrap'

      const idBadge = document.createElement('span')
      idBadge.className = 'id-badge'
      idBadge.textContent = group.id

      const titleEl = document.createElement('h2')
      titleEl.className = 'group-title'
      titleEl.textContent = group.title || group.id

      const modeBadge = document.createElement('span')
      modeBadge.className = 'mode-badge'
      modeBadge.textContent = group.mode === 'pair' ? 'Call & Response' : group.mode === 'loop' ? 'Loop' : 'One-Shot'

      titleWrap.append(idBadge, titleEl, modeBadge)

      const headerActions = document.createElement('div')
      headerActions.className = 'group-header-actions'

      const isPairGroup = group.mode === 'pair'
      const candidates = Array.isArray(group.candidates) ? group.candidates : []
      if (isPairGroup && candidates.length >= 2) {
        const biteCand = candidates.find(c => c.role === 'bite') || candidates[0]
        const perfCand = candidates.find(c => c.role === 'perfect') || candidates[1]
        const pairBtn = document.createElement('button')
        pairBtn.type = 'button'
        pairBtn.className = 'play-btn btn-primary'
        const idlePairLabel = 'Zusammenspiel testen (Biss -> 0,85 s -> Perfect)'
        pairBtn.dataset.idleLabel = idlePairLabel
        const pairText = document.createElement('span')
        pairText.className = 'play-btn-text'
        pairText.textContent = idlePairLabel
        pairBtn.append(pairText)
        pairBtn.addEventListener('click', () => {
          playPairSequence({
            key: 'pair:' + group.id,
            biteUrl: biteCand.path,
            perfectUrl: perfCand.path,
            btnEl: pairBtn,
            cardEl: card,
          })
        })
        headerActions.append(pairBtn)
      } else {
        const loopLabel = document.createElement('label')
        loopLabel.className = 'loop-toggle'
        const loopInput = document.createElement('input')
        loopInput.type = 'checkbox'
        loopInput.checked = loopState[group.id]
        loopInput.addEventListener('change', () => {
          loopState[group.id] = loopInput.checked
          if (activeAudio && activeCardEl === card) activeAudio.loop = loopInput.checked
        })
        loopLabel.append(loopInput, document.createTextNode('Loop'))
        headerActions.append(loopLabel)
      }

      if (group.currentPath) {
        const currentBtn = document.createElement('button')
        currentBtn.type = 'button'
        currentBtn.className = 'play-btn is-current'
        currentBtn.dataset.idleLabel = 'Aktuell im Spiel'
        const curText = document.createElement('span')
        curText.className = 'play-btn-text'
        curText.textContent = 'Aktuell im Spiel'
        const curDur = document.createElement('span')
        curDur.className = 'duration-pill'
        curDur.textContent = '...'
        currentBtn.append(curText, curDur)
        probeDuration(group.currentPath, curDur)

        currentBtn.addEventListener('click', () => {
          playTrack({
            key: 'cand:' + group.id + ':current',
            url: group.currentPath,
            loop: loopState[group.id],
            btnEl: currentBtn,
            cardEl: card,
          })
        })
        headerActions.append(currentBtn)
      }

      header.append(titleWrap, headerActions)

      const candidatesRow = document.createElement('div')
      candidatesRow.className = 'candidates-row'
      const candidateBoxes = []

      candidates.forEach((cand, idx) => {
        const choiceTag = '#' + (idx + 1)
        const box = document.createElement('div')
        box.className = 'candidate-box'
        if (candidatesState.choices[group.id] === choiceTag) box.classList.add('is-selected')
        candidateBoxes.push({ tag: choiceTag, box })

        const top = document.createElement('div')
        top.className = 'candidate-top'

        const labelEl = document.createElement('span')
        labelEl.className = 'candidate-label'
        labelEl.textContent = cand.label || ('Kandidat ' + choiceTag)

        const sourceEl = document.createElement('span')
        sourceEl.className = 'source-badge'
        sourceEl.textContent = cand.source || 'Kandidat'

        top.append(labelEl, sourceEl)

        const notesEl = document.createElement('p')
        notesEl.className = 'candidate-notes'
        notesEl.textContent = cand.notes || ''

        const playBtn = document.createElement('button')
        playBtn.type = 'button'
        playBtn.className = 'play-btn'
        playBtn.dataset.idleLabel = 'Abspielen (' + choiceTag + ')'
        const btnText = document.createElement('span')
        btnText.className = 'play-btn-text'
        btnText.textContent = 'Abspielen (' + choiceTag + ')'
        const durPill = document.createElement('span')
        durPill.className = 'duration-pill'
        durPill.textContent = '...'
        playBtn.append(btnText, durPill)
        probeDuration(cand.path, durPill)

        const progressTrack = document.createElement('div')
        progressTrack.className = 'progress-track'
        const progressFill = document.createElement('div')
        progressFill.className = 'progress-fill'
        progressTrack.append(progressFill)

        const errEl = document.createElement('div')
        errEl.className = 'candidate-error'

        playBtn.addEventListener('click', () => {
          playTrack({
            key: 'cand:' + group.id + ':' + (cand.id || idx),
            url: cand.path,
            loop: loopState[group.id],
            btnEl: playBtn,
            cardEl: card,
            candidateBoxEl: box,
            progressEl: progressFill,
            errorEl: errEl,
          })
        })

        box.append(top, notesEl, playBtn, progressTrack, errEl)
        candidatesRow.append(box)
      })

      const decisionRow = document.createElement('div')
      decisionRow.className = 'decision-row'

      const choiceGroup = document.createElement('div')
      choiceGroup.className = 'choice-group'

      const optionDefs = isPairGroup
        ? [
          { value: 'Paar passt', label: 'Paar passt', isReject: false },
          { value: 'Neu machen', label: 'Neu machen', isReject: true },
        ]
        : [
          ...candidates.map((_, idx) => ({
            value: '#' + (idx + 1),
            label: '#' + (idx + 1),
            isReject: false,
          })),
          ...(group.currentPath ? [{ value: 'Aktuell', label: 'Aktuell behalten', isReject: false }] : []),
          { value: 'Keiner passt', label: 'Keiner passt', isReject: true },
        ]

      if (isPairGroup) {
        const v = candidatesState.choices[group.id]
        card.classList.toggle('is-verdict-ok', v === 'Paar passt')
        card.classList.toggle('is-verdict-redo', v === 'Neu machen')
      }

      const choiceButtons = []
      for (const opt of optionDefs) {
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.className = 'choice-btn' + (opt.isReject ? ' is-reject' : '')
        btn.textContent = opt.label
        if (candidatesState.choices[group.id] === opt.value) btn.classList.add('is-active')
        btn.addEventListener('click', () => {
          if (candidatesState.choices[group.id] === opt.value) {
            delete candidatesState.choices[group.id]
          } else {
            candidatesState.choices[group.id] = opt.value
          }
          persistCandidatesState()
          for (const b of choiceButtons) {
            b.el.classList.toggle('is-active', candidatesState.choices[group.id] === b.value)
          }
          for (const cb of candidateBoxes) {
            cb.box.classList.toggle('is-selected', candidatesState.choices[group.id] === cb.tag)
          }
          if (isPairGroup) {
            const v = candidatesState.choices[group.id]
            card.classList.toggle('is-verdict-ok', v === 'Paar passt')
            card.classList.toggle('is-verdict-redo', v === 'Neu machen')
          }
          updateFooter()
        })
        choiceButtons.push({ value: opt.value, el: btn })
        choiceGroup.append(btn)
      }

      const commentInput = document.createElement('input')
      commentInput.type = 'text'
      commentInput.className = 'comment-input'
      commentInput.placeholder = 'Optionaler Kommentar zu ' + group.id + '...'
      commentInput.value = candidatesState.comments[group.id] || ''
      commentInput.addEventListener('input', () => {
        candidatesState.comments[group.id] = commentInput.value
        persistCandidatesState()
      })

      decisionRow.append(choiceGroup, commentInput)
      card.append(header, candidatesRow, decisionRow)
      groupsGridEl.append(card)
    }

    updateFooter()
  }

  function renderInventoryCategoryView(catId) {
    approvedStripEl.classList.remove('is-visible')
    escalationBarEl.classList.remove('is-visible')
    inventoryToolbarEl.classList.add('is-visible')
    groupsGridEl.replaceChildren()

    const cat = inventory && Array.isArray(inventory.categories)
      ? inventory.categories.find(c => c.id === catId)
      : null
    if (!cat) {
      showStatus('Kategorie nicht gefunden oder full-inventory.json noch nicht geladen.', true)
      updateFooter()
      return
    }

    hideStatus()
    const needle = inventorySearch.trim().toLowerCase()
    const filtered = (cat.items || []).filter(item => {
      const verdict = inventoryState.choices[item.id] || ''
      if (inventoryFilter === 'open' && verdict !== '') return false
      if (inventoryFilter === 'redo' && verdict !== 'redo') return false
      if (inventoryFilter === 'ok' && verdict !== 'ok') return false
      if (needle) {
        const hay = (item.id + ' ' + item.title + ' ' + (item.bus || '')).toLowerCase()
        if (!hay.includes(needle)) return false
      }
      return true
    })

    if (!filtered.length) {
      showStatus('Keine Eintraege fuer diesen Filter in "' + cat.label + '".', false)
      updateFooter()
      return
    }

    for (const item of filtered) {
      const loopKey = 'inv:' + item.id
      if (typeof loopState[loopKey] !== 'boolean') {
        loopState[loopKey] = item.mode === 'loop'
      }
      const verdict = inventoryState.choices[item.id] || ''

      const card = document.createElement('article')
      card.className = 'group-card' + (verdict === 'ok' ? ' is-verdict-ok' : verdict === 'redo' ? ' is-verdict-redo' : '')
      card.dataset.groupId = item.id

      const header = document.createElement('div')
      header.className = 'group-header'

      const titleWrap = document.createElement('div')
      titleWrap.className = 'group-title-wrap'

      const idBadge = document.createElement('span')
      idBadge.className = 'id-badge'
      idBadge.textContent = item.id

      const titleEl = document.createElement('h2')
      titleEl.className = 'group-title'
      titleEl.textContent = item.title || item.id

      const modeBadge = document.createElement('span')
      modeBadge.className = 'mode-badge'
      modeBadge.textContent = (item.bus || 'sfx') + ' / ' + (item.mode === 'loop' ? 'Loop' : 'One-Shot')

      titleWrap.append(idBadge, titleEl, modeBadge)

      const headerActions = document.createElement('div')
      headerActions.className = 'group-header-actions'

      const loopLabel = document.createElement('label')
      loopLabel.className = 'loop-toggle'
      const loopInput = document.createElement('input')
      loopInput.type = 'checkbox'
      loopInput.checked = loopState[loopKey]
      loopInput.addEventListener('change', () => {
        loopState[loopKey] = loopInput.checked
        if (activeAudio && activeCardEl === card) activeAudio.loop = loopInput.checked
      })
      loopLabel.append(loopInput, document.createTextNode('Loop'))
      headerActions.append(loopLabel)

      header.append(titleWrap, headerActions)

      const takesRow = document.createElement('div')
      takesRow.className = 'takes-row'

      const progressTrack = document.createElement('div')
      progressTrack.className = 'progress-track'
      const progressFill = document.createElement('div')
      progressFill.className = 'progress-fill'
      progressTrack.append(progressFill)

      const errEl = document.createElement('div')
      errEl.className = 'candidate-error'

      const takes = Array.isArray(item.takes) ? item.takes : []
      takes.forEach((take, idx) => {
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.className = 'play-btn take-btn'
        const idle = take.label || ('Take ' + (idx + 1))
        btn.dataset.idleLabel = idle
        const textSpan = document.createElement('span')
        textSpan.className = 'play-btn-text'
        textSpan.textContent = idle
        const durPill = document.createElement('span')
        durPill.className = 'duration-pill'
        durPill.textContent = '...'
        btn.append(textSpan, durPill)
        probeDuration(take.path, durPill)

        btn.addEventListener('click', () => {
          const shouldLoop = take.mode === 'loop' ? true : loopState[loopKey]
          playTrack({
            key: 'inv:' + item.id + ':' + idx,
            url: take.path,
            loop: shouldLoop,
            btnEl: btn,
            cardEl: card,
            progressEl: progressFill,
            errorEl: errEl,
          })
        })
        takesRow.append(btn)
      })

      const decisionRow = document.createElement('div')
      decisionRow.className = 'decision-row'

      const choiceGroup = document.createElement('div')
      choiceGroup.className = 'choice-group'

      const okBtn = document.createElement('button')
      okBtn.type = 'button'
      okBtn.className = 'choice-btn' + (verdict === 'ok' ? ' is-active' : '')
      okBtn.textContent = 'Passt'

      const redoBtn = document.createElement('button')
      redoBtn.type = 'button'
      redoBtn.className = 'choice-btn is-reject' + (verdict === 'redo' ? ' is-active' : '')
      redoBtn.textContent = 'Neu machen'

      const setVerdict = next => {
        if (inventoryState.choices[item.id] === next) {
          delete inventoryState.choices[item.id]
        } else {
          inventoryState.choices[item.id] = next
        }
        persistInventoryState()
        const cur = inventoryState.choices[item.id] || ''
        okBtn.classList.toggle('is-active', cur === 'ok')
        redoBtn.classList.toggle('is-active', cur === 'redo')
        card.classList.toggle('is-verdict-ok', cur === 'ok')
        card.classList.toggle('is-verdict-redo', cur === 'redo')
        renderTabs()
        updateFooter()
      }

      okBtn.addEventListener('click', () => setVerdict('ok'))
      redoBtn.addEventListener('click', () => setVerdict('redo'))

      choiceGroup.append(okBtn, redoBtn)

      const commentInput = document.createElement('input')
      commentInput.type = 'text'
      commentInput.className = 'comment-input'
      commentInput.placeholder = 'Kommentar zu ' + item.id + ' (z. B. zu laut, zu dumpf)...'
      commentInput.value = inventoryState.comments[item.id] || ''
      commentInput.addEventListener('input', () => {
        inventoryState.comments[item.id] = commentInput.value
        persistInventoryState()
      })

      decisionRow.append(choiceGroup, commentInput)
      card.append(header, takesRow, progressTrack, errEl, decisionRow)
      groupsGridEl.append(card)
    }

    updateFooter()
  }

  function renderActiveView() {
    if (activeTab === 'candidates') {
      renderCandidatesView()
    } else {
      renderInventoryCategoryView(activeTab)
    }
  }

  async function playEscalationSequence() {
    if (isEscalating) {
      stopAllAudio(true)
      return
    }
    if (!biteGroups.length) return

    stopAllAudio(true)
    const token = ++escalationToken
    isEscalating = true
    playEscalationBtn.textContent = 'Eskalation stoppen'

    const sourceMode = escalationSourceEl.value
    for (let i = 0; i < biteGroups.length; i++) {
      if (token !== escalationToken) break
      const group = biteGroups[i]
      const cands = Array.isArray(group.candidates) ? group.candidates : []
      let url = ''
      let label = ''

      if (sourceMode === 'current') {
        url = group.currentPath || ''
        label = 'Aktuell'
      } else if (sourceMode === 'selected') {
        const choice = candidatesState.choices[group.id]
        if (choice === 'Aktuell' && group.currentPath) {
          url = group.currentPath
          label = 'Aktuell'
        } else if (choice && choice.startsWith('#')) {
          const idx = Math.max(0, Number(choice.slice(1)) - 1)
          const c = cands[idx] || cands[0]
          url = c ? c.path : (group.currentPath || '')
          label = choice
        } else if (cands[0]) {
          url = cands[0].path
          label = '#1'
        }
      } else {
        const idx = Number(sourceMode)
        const c = cands[idx] || cands[0]
        url = c ? c.path : (group.currentPath || '')
        label = '#' + (idx + 1)
      }

      if (!url) continue
      const cardEl = groupsGridEl.querySelector('[data-group-id="' + CSS.escape(group.id) + '"]')
      escalationStatusEl.textContent = 'Spielt ' + (i + 1) + '/' + biteGroups.length + ': ' + group.title + ' (' + label + ')'

      await new Promise(resolve => {
        playTrack({
          key: 'escalation:' + group.id + ':' + token,
          url,
          loop: false,
          cardEl,
          onEnded: resolve,
        })
      })

      if (token !== escalationToken) break
      await new Promise(resolve => setTimeout(resolve, 420))
    }

    if (token === escalationToken) {
      isEscalating = false
      playEscalationBtn.textContent = 'Alle Seltenheiten nacheinander abspielen'
      escalationStatusEl.textContent = 'Eskalations-Durchlauf beendet.'
    }
  }

  async function loadAll() {
    manifestMetaEl.textContent = 'Lade Audio-Listen...'
    const stamp = '?t=' + Date.now()

    const [candRes, invRes] = await Promise.allSettled([
      fetch(MANIFEST_URL + stamp, { cache: 'no-store' }),
      fetch(INVENTORY_URL + stamp, { cache: 'no-store' }),
    ])

    if (candRes.status === 'fulfilled' && candRes.value.ok) {
      manifest = await candRes.value.json()
      candidatesStorageKey = manifest.generatedAt
        ? (CANDIDATES_STORAGE_PREFIX + ':' + manifest.generatedAt)
        : CANDIDATES_STORAGE_PREFIX
      candidatesState = loadJsonState(candidatesStorageKey)
    } else {
      manifest = null
    }

    if (invRes.status === 'fulfilled' && invRes.value.ok) {
      inventory = await invRes.value.json()
    } else {
      inventory = null
    }

    const candCount = manifest && Array.isArray(manifest.groups) ? manifest.groups.length : 0
    const invItems = inventory ? inventory.totalItems : 0
    const invFiles = inventory ? inventory.totalFiles : 0
    const dateLabel = manifest && manifest.generatedAt ? manifest.generatedAt : 'Aktuell'
    manifestMetaEl.textContent =
      candCount + ' Problem-Sound-Gruppen (' + dateLabel + ') | Komplett-Inventar: ' + invItems + ' Familien (' + invFiles + ' Dateien)'

    renderTabs()
    renderActiveView()
  }

  const initVol = loadStoredVolume()
  volumeSliderEl.value = String(initVol)
  volumeValEl.textContent = initVol + '%'
  volumeSliderEl.addEventListener('input', () => {
    const vol = Number(volumeSliderEl.value)
    volumeValEl.textContent = vol + '%'
    if (activeAudio) activeAudio.volume = getMasterVolume()
    if (pairSecondAudio) pairSecondAudio.volume = getMasterVolume()
    saveStoredVolume(vol)
  })

  stopAllBtn.addEventListener('click', () => stopAllAudio(true))
  playEscalationBtn.addEventListener('click', () => void playEscalationSequence())

  filterChipsEl.querySelectorAll('.filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      inventoryFilter = btn.dataset.filter || 'all'
      filterChipsEl.querySelectorAll('.filter-chip').forEach(b => {
        b.classList.toggle('is-active', b === btn)
      })
      if (activeTab !== 'candidates') renderActiveView()
    })
  })

  inventorySearchEl.addEventListener('input', () => {
    inventorySearch = inventorySearchEl.value
    if (activeTab !== 'candidates') renderActiveView()
  })

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      stopAllAudio(true)
    }
  })

  copyBtn.addEventListener('click', async () => {
    const text = buildApprovalSummary()
    if (!text) {
      copyFeedbackEl.textContent = 'Noch leer'
      setTimeout(() => { copyFeedbackEl.textContent = '' }, 1800)
      return
    }
    try {
      await navigator.clipboard.writeText(text)
      copyFeedbackEl.textContent = 'Kopiert!'
      fallbackCopyEl.classList.remove('is-visible')
    } catch {
      fallbackCopyTextEl.value = text
      fallbackCopyEl.classList.add('is-visible')
      fallbackCopyTextEl.focus()
      fallbackCopyTextEl.select()
      copyFeedbackEl.textContent = 'Unten markiert'
    }
    setTimeout(() => { copyFeedbackEl.textContent = '' }, 2400)
  })

  resetBtn.addEventListener('click', () => {
    if (activeTab === 'candidates') {
      candidatesState = { choices: {}, comments: {} }
      persistCandidatesState()
    } else {
      inventoryState = { choices: {}, comments: {} }
      persistInventoryState()
    }
    fallbackCopyEl.classList.remove('is-visible')
    renderTabs()
    renderActiveView()
  })

  void loadAll()
})()
