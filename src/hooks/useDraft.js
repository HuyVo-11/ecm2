import { useCallback, useState } from 'react'

// A value the shopper edits before it is applied. It starts as `source` and goes back to it whenever
// `sourceKey`, a string, changes. Gives [draft, setDraft].
export const useDraft = (source, sourceKey = source) => {
    const [state, setState] = useState({ draft: source, sourceKey })

    if (state.sourceKey !== sourceKey) setState({ draft: source, sourceKey })

    const setDraft = useCallback((draft) => setState((prev) => ({ ...prev, draft })), [])

    return [state.draft, setDraft]
}
