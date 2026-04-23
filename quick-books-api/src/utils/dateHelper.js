const formatDateForQuickBooks = (date) => {
  return date.toUTCString();
};

const parseQuickBooksDate = (dateString) => {
  return new Date(dateString);
};

export { formatDateForQuickBooks, parseQuickBooksDate };