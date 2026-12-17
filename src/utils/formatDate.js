// "2013-12-19" → "Dec 19, 2013" or "19 thg 12, 2013". UTC: a date without a time has no time zone.
export const formatDate = (isoDate, language) => {
    return new Intl.DateTimeFormat(language, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(isoDate))
}
