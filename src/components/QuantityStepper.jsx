/** Переключатель количества: − / значение / +. */
export default function QuantityStepper({ value, onChange, min = 1, max = 99, label = 'Количество' }) {
  const decrease = () => onChange(Math.max(min, value - 1))
  const increase = () => onChange(Math.min(max, value + 1))

  return (
    <div className="stepper" role="group" aria-label={label}>
      <button type="button" className="stepper__btn" onClick={decrease} disabled={value <= min} aria-label="Уменьшить количество">
        −
      </button>
      <span className="stepper__value" aria-live="polite">
        {value}
      </span>
      <button type="button" className="stepper__btn" onClick={increase} disabled={value >= max} aria-label="Увеличить количество">
        +
      </button>
    </div>
  )
}
