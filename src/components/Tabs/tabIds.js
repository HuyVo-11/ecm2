// The ids that tie the tabs to the panel they change; `baseId` is unique in the page
export const getTabId = (baseId, key) => `${baseId}-tab-${key}`

export const getPanelId = (baseId) => `${baseId}-panel`
