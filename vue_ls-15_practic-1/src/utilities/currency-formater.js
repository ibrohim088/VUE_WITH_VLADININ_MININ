// currency-formater - valyutani shakllantiruvchi
// Intl.NumberFormat — это встроенный объект JavaScript для форматирования чисел.

export default function currencyFormater(value) {
  return new Intl.NumberFormat('uz-UZ', {
    style: 'currency',
    currency: "UZS",
  }).format(value)
}