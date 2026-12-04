
export default function validDate(date) {
  if (!date) {
    return false;
  }

  const parsedDate = new Date(date);

  return !Number.isNaN(parsedDate.getTime());
}
