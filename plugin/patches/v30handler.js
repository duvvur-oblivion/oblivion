    } else if (msg.type === 'v30Map') {
      try { figma.ui.postMessage({ type: 'v30Done', data: await v30Map(function (t, pct) { figma.ui.postMessage({ type: 'v30Step', text: t, pct: pct }) }) }) } catch (e) { figma.ui.postMessage({ type: 'v30Done', data: { error: (e && e.message) || String(e) } }) }
