export function bindSlider({
  input,
  output,
  format = (value) => String(value),
  parse = Number,
  onChange = null
}) {
  if (!(input instanceof HTMLInputElement) || input.type !== "range") {
    throw new TypeError('bindSlider expects an <input type="range">.');
  }

  const currentValue = () => parse(input.value);

  function render() {
    const value = currentValue();
    if (output) output.textContent = format(value);
    return value;
  }

  function handleInput() {
    onChange?.(render());
  }

  input.addEventListener("input", handleInput);
  render();

  return {
    getValue: currentValue,
    setValue(value, { emit = false } = {}) {
      input.value = String(value);
      const parsed = render();
      if (emit) onChange?.(parsed);
    },
    destroy() {
      input.removeEventListener("input", handleInput);
    }
  };
}
