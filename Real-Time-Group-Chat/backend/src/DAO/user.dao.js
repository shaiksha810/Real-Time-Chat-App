import userModel from "../models/user.model.js"



export async function createUser(input) {
  return userModel.create(input);
}


export async function updateRefreshToken(id, token, expectedToken) {
  const filter = { _id: id };
  if (expectedToken !== undefined) filter.refreshToken = expectedToken;
  return userModel.findOneAndUpdate(filter, { refreshToken: token }, { new: true }).exec();
}


export async function findUserByEmail(email) {

  return userModel.findOne({ email }).select('+password').exec();

}


export async function findUserByIdWithRefreshToken(id) {
  return userModel.findById(id).select('+refreshToken').exec();
}
