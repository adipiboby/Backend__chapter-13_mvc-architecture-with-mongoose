import User from "./UserModel.js";

const user = await User.findOne({ email: "mmm@gmail.com" })
// .populate({
//   path: "parentId",
//   select: "name age -_id",
//   populate: {},
// });

console.log(user._id);
// console.log(user.toJSON());
console.log(user.toJSON({virtuals:true}));
