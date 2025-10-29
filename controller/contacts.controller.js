import Contact from "../models/contacts.models.js";

export const getContact = async (req, res) => {
  const { page = 1, limit = 4 } = req.query;

  const options = {
    page: parseInt(page),
    limit: parseInt(limit),
  };

  const result = await Contact.paginate({}, options);

  res.render("home", {
    contacts: result.docs,
    page: result.page,
    totalPages: result.totalPages,
  });
};

export const addContact = (req, res) => {
  res.render("add-contact");
};

export const addContactPost = async (req, res) => {
  // const contact = await Contact.insertOne({
  //   first_name: req.body.first_name,
  //   last_name: req.body.last_name,
  //   email: req.body.email,
  //   phone: req.body.phone,
  //   address: req.body.address,
  // });

  await Contact.create(req.body);
  res.redirect("/");
};

export const showContact = async (req, res) => {
  try {
    const { id } = req.params; // get id from URL
    const contact = await Contact.findById(id); // fetch from MongoDB

    if (!contact) {
      return res.status(404).send("Contact not found");
    }

    res.render("show-contact", { contact }); // pass contact to EJS
  } catch (error) {
    console.error("❌ Error fetching contact:", error);
    res.status(500).send("Internal Server Error");
  }
};

export const updateContact = async (req, res) => {
  const { id } = req.params;
  const contact = await Contact.findById(id); // fetch from MongoDB
  res.render("update-contact", { contact }); // pass contact to EJS
};

export const updateContactId = async (req, res) => {
  const { id } = req.params;

  await Contact.findByIdAndUpdate(id, req.body);
  res.redirect("/");
};

export const deleteContact = async (req, res) => {
  const { id } = req.params;
  await Contact.findByIdAndDelete(id, req.body);
  res.redirect("/");
};
