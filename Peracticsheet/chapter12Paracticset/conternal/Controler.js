

exports.FormController=(req, res) => {
  res.render("Form");

}
exports.contactController= (req, res) => {
  res.render("Contect",{active:"Contact"})

}

exports.navController= (req, res) => {
  res.render("Home",{active:"Home"});
}

exports.aboutController= (req, res) => {
  res.render("About",{active:"About"});
}