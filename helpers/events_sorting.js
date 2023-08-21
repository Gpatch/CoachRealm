//Convert raw data entry to format for the calendar
const transformRawEvent = rawEvent => {
  let type;
  let constructed_title;
  switch (rawEvent.type) {
    case 0:
      type = 'Session';
      break;
    case 1:
      type = 'Other';
      break;
  }

  if (type === 'Session') {
    constructed_title = `${type}: ${rawEvent.first_name} ${rawEvent.last_name}`;
  } else {
    constructed_title = `${rawEvent.custom_event}`;
  }

  const final = {
    title: rawEvent.date,
    data: [
      {
        from_time: rawEvent.from_time,
        until_time: rawEvent.until_time,
        title: constructed_title,
        description: rawEvent.description,
      },
    ],
  };
  return final;
};

//Appends a new event of transformed format to events ready for agenda
// const appendNewEvent = (eventsArray, event) => {
//   if (eventsArray.length > 0) {
//     const foundItem = eventsArray.find(item => item.title === event.title);
//     if (foundItem) {
//       foundItem.data.push(event.data[0]);
//       const sortedDateEvents = sortByDate(eventsArray);
//       const sortedEvents = sortByTime(sortedDateEvents, foundItem);
//       return sortedEvents;
//     } else {
//       const updatedEvents = [...events, {title: event.title, data: event.data}];
//       const sortedEvents = sortByDate(updatedEvents);
//       return sortedEvents;
//     }
//   } else {
//     return [event];
//   }
// };

//Sorting event date sections
export const sortByDate = eventsArray => {
  const sortedData = eventsArray.sort(
    (a, b) => new Date(a.title) - new Date(b.title),
  );
  return sortedData;
};

//Sorting events for a date by time
export const sortByTime = (eventsArray, foundItem) => {
  const sortedData = foundItem.data.sort(
    (a, b) => new Date(a.from_time) - new Date(b.from_time),
  );
  const updatedEvents = eventsArray.map(event =>
    event.title === foundItem.title ? {...event, data: sortedData} : event,
  );
  return updatedEvents;
};

// const convertAllEvents = rawEvents => {
//   let eventsArray = [];
//   rawEvents.forEach(event => {
//     let transformedEvent = transformRawEvent(event);
//     eventsArray = appendNewEvent(eventsArray, transformedEvent);
//   });
//   return eventsArray;
// };
