
type SelectProps = {
  options: string[],
  onChange: (value: string) => void,
  value: string,
  disabled?: boolean,
  name: string,
  defaultValue?: string,
}

function Select({ options, onChange, value, disabled, name, defaultValue }: SelectProps) {
  return (
    <div>
      <select
        disabled={disabled}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        defaultValue={defaultValue}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Select