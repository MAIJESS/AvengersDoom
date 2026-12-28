export async function screen({ activeTheme }) {
  const on = activeTheme === "avengers-doomsday";
  return { type: "ElevatedButton", labelText: on ? "Desactivar tema Doomsday" : "Activar tema Doomsday", labelTextEn: on ? "Turn off Doomsday theme" : "Turn on Doomsday theme", onPressed: { go: { useTheme: { theme: on ? null : "avengers-doomsday" } } } };
}
export async function screenEvent() { return null; }
