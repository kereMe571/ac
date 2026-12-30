/* Olaylara erişim. Verinin kendisi js/models/events/ içinde. */
AC.EventModel = {
  all: () => AC.events,
  findOpen: id => AC.events.find(event => event.open && event.id === id)
};
