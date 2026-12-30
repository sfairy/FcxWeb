// Password strength policy check (semantic replacement for webpack module df9b).
export function isValidStrongPassword(value) {
  return "string" == typeof value && value.length >= 6 && /[A-Za-z]/.test(value) && /\d/.test(value);
}
export default isValidStrongPassword;
