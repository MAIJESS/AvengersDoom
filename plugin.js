// Avengers: Doomsday · tema para Kino (apiVersion 18)
// El tema vive en kino-plugin.json. Este archivo solo dibuja la pantalla de presentación.

const THEME_ID = "avengers-doomsday";

export async function screen({ activeTheme }) {
  const on = activeTheme === THEME_ID;
  return {
    type: "SingleChildScrollView",
    children: [
      {
        type: "Column",
        padding: { compact: 16, expanded: 32 },
        gap: 12,
        children: [
          { type: "Text", text: "Avengers: Doomsday", style: "h1" },
          {
            type: "Text",
            text: "Negro, verde brillante y metal cromado, con un logo de Kino que imita la tipografía de la película.",
            textEn: "Black, bright green and chrome metal, with a Kino logo that mimics the movie's lettering.",
            style: "p",
            color: "muted",
          },
          {
            type: "ElevatedButton",
            key: "btn-" + THEME_ID,
            labelText: on ? "Quitar tema" : "Usar este tema",
            labelTextEn: on ? "Turn off" : "Use this theme",
            onPressed: { go: { useTheme: { theme: on ? null : THEME_ID } } },
          },
        ],
      },
    ],
  };
}

export async function screenEvent() {
  return null;
}
