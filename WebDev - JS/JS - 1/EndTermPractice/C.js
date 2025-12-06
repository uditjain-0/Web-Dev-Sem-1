// let settings = {
//     theme : "light"
// }
// settings.theme = "dark"

// console.log(settings)

function mutateSettings() {
  const settings = { theme: "light" };
  settings.theme = "dark"; // allowed, we didn’t reassign the whole object
  return settings;
}