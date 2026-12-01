    } else if (msg.type === 'v29Checkpoint') {
      var ok29 = true; try { await figma.saveVersionHistoryAsync('Before Oblivion v29 tokens', 'Saved by the Oblivion plugin.') } catch (e) { ok29 = false }
      figma.ui.postMessage({ type: 'v29Checkpointed', ok: ok29 })
    } else if (msg.type === 'v29Run') {
      try { figma.ui.postMessage({ type: 'v29Done', data: await v29Tokens(!!msg.apply, function (t, pct) { figma.ui.postMessage({ type: 'v29Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v29Done', data: { error: (e && e.message) || String(e), changes: [] } }) }
