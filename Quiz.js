function getMonthName(n) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  for (let i = 0; i < months.length; i++) {
    if (i + 1 === n) {
      return months[i];
    }
  }
  return "Invalid Month";
}

module.exports = getMonthName;