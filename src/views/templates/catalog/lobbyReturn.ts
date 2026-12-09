/*
  Where the reader left each lobby (the Templates index, a section's
  gallery): the card they opened and how far down the lobby was scrolled.
  Kept for the visit (module state), so coming back — by the trail above a
  template page or the browser's Back — puts the lobby where it was, the
  focus on that card's link.
*/

const places = new Map<string, { id: string; scrollY: number }>();

/** The reader opens a card of the lobby at `lobby` (its address). */
export const rememberLobbyPlace = (lobby: string, id: string, scrollY: number): void => {
    places.set(lobby, { id, scrollY });
};

/** Where to put the lobby back, if the reader left it from a card. */
export const lobbyPlace = (lobby: string): { id: string; scrollY: number } | undefined => places.get(lobby);

/** The lobby is back in place: next time it opens at the top. */
export const forgetLobbyPlace = (lobby: string): void => {
    places.delete(lobby);
};
