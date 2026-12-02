export type ChoiceOption = { value: string; label: string; disabled?: boolean };
const normalize = (value: string) =>
  value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("en").trim();
export function filterChoiceOptions(options: ChoiceOption[], query: string) {
  const needle = normalize(query);
  return needle
    ? options.filter((option) =>
        normalize(`${option.label} ${option.value}`).includes(needle),
      )
    : options;
}
export function toggleChoice(values: string[], option: ChoiceOption) {
  if (option.disabled) return values;
  return values.includes(option.value)
    ? values.filter((value) => value !== option.value)
    : [...new Set([...values, option.value])];
}
export function toggleVisibleChoices(
  values: string[],
  visible: ChoiceOption[],
) {
  const enabled = visible
    .filter((option) => !option.disabled)
    .map((option) => option.value);
  if (!enabled.length) return values;
  return enabled.every((value) => values.includes(value))
    ? values.filter((value) => !enabled.includes(value))
    : [...new Set([...values, ...enabled])];
}
export function clearEnabledChoices(values: string[], options: ChoiceOption[]) {
  const locked = new Set(
    options.filter((option) => option.disabled).map((option) => option.value),
  );
  return values.filter((value) => locked.has(value));
}
