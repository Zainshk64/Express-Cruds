import mongoose, { plugin } from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const contactScheme = mongoose.Schema({
  first_name: {
    type: String,
  },
  last_name: {
    type: String,
  },
  phone: {
    type: String,
  },
  email: {
    type: String,
  },

  address: {
    type: String,
  },
});

contactScheme.plugin(mongoosePaginate);

const Contact = mongoose.model("Contact", contactScheme);
export default Contact; 
