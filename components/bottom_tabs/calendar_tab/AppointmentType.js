export const AppointmentTypes = new Map();
AppointmentTypes.set(0, 'Session');
AppointmentTypes.set(1, 'Consultation');
AppointmentTypes.set(2, 'Other');

// Retrieve the key by value
export const getKeyByValue = (map, value) => {
  for (const [key, val] of map) {
    if (val === value) {
      return key;
    }
  }
  return undefined; // Value not found
};
