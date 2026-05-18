export const normalizeDigits = (str: string): string => {
  return str.replace(/[٠-٩۰-۹]/g, (match) => {
    const charCode = match.charCodeAt(0)
    if (charCode >= 0x0660 && charCode <= 0x0669) {
      return String.fromCharCode(charCode - 0x0660 + 0x0030)
    }
    if (charCode >= 0x06F0 && charCode <= 0x06F9) {
      return String.fromCharCode(charCode - 0x06F0 + 0x0030)
    }
    return match
  })
}

export const parseNumber = (raw: string): string => {
  const normalized = normalizeDigits(raw)
  return normalized.replace(/\D/g, "")
}

export const formatNumber = (
  value: string | number | null,
  locale: string = "en-US"
): { display: string; numeric: number | null; isValidNumber: boolean } => {
  if (value == null || value === "") {
    return { display: "", numeric: null, isValidNumber: false }
  }

  const cleaned = typeof value === "string" ? parseNumber(value) : value.toString()

  if (cleaned === "") {
    return { display: "", numeric: null, isValidNumber: false }
  }

  const numeric = Number(cleaned)
  const display = new Intl.NumberFormat(locale).format(numeric)

  return {
    display,
    numeric,
    isValidNumber: true,
  }
}
