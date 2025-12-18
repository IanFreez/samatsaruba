export const formatReadableDate = (dateString) => {
  if (!dateString) return ""

  return new Date(dateString).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

export function formatThousandInteger(value) {
  if (value == null) return "0"

  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}
