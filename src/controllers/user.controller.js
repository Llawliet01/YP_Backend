import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { uploadImage } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler(async (req, res) => {
  //get user details from frontend
  //validation of user details- not empty, email format, password strength, etc.
  //check if user exist: username or email
  //check for images,check for avatar
  //upload on cloudinary,avatar
  //create user object and save to database
  //remove pwd and response token field from response
  //check for user creation
  //return respomse

  const { fullName, username, email, password } = req.body;
  console.log(req.body);
  console.log(fullName, username, email, password);

  if (
    [fullName, username, email, password].some((field) => field?.trim() === "")
  ) {
    throw new ApiError(400, "All fields are required");
  }

  User.findOne({ $or: [{ username }, { email }] }).then((user) => {
    if (user) {
      throw new ApiError(409, "User with email or username already exists");
    }
  });

  const avatarlocalPath = req.files?.avatar[0]?.path;
  const coverImagelocalPath = req.files?.coverImage[0]?.path;

  if (!avatarlocalPath) {
    throw new ApiError(400, "Avatar is required");
  }

  const avatar = await uploadImage(avatarlocalPath);
  let coverImage;
  if (coverImagelocalPath) {
    coverImage = await uploadImage(coverImagelocalPath);
  }

  if (!avatar) throw new ApiError(500, "Error while uploading avatar");

  const user = await User.create({
    fullName,
    username: username.toLowerCase(),
    email,
    password,
    avatar: avatar.url,
    coverImage: coverImage?.url,
  })

  const createdUser = await User.findById(user._id).select("-password -refreshToken");

  if(!createdUser) throw new ApiError(500, "Error while creating user");

  return res.status(201).json(new ApiResponse(201, createdUser, "User created successfully"));

});

export { registerUser };
