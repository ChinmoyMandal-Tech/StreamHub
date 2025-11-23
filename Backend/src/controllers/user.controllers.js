import { User } from "../models/User.model.js";
import jwt from "jsonwebtoken";
import { ApiError } from "../util/apiError.js";
import { ApiResponse } from "../util/apiRespons.js";


const generateAccessRefreshToken = async (userId) => {

    try {
        const user = await User.findById(userId);
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false })

        return { accessToken, refreshToken };

    } catch (error) {
        console.log("Something went wrong while generating referesh and access token")
    }

}

const registerUser = async (req, res) => {

    const { fullName, email, password, userName } = req.body;

    if ([fullName, email, password, userName].some((field) => field?.trim() === "")) {
        return res.status(400).json("All fields required");
    }

    const existEmail = await User.findOne({ email })
    if (existEmail) {
        return res.status(409).json(new ApiResponse(409, {}, "User with email already exists"))
    }

    const existUser = await User.findOne({ userName })
    if (existUser) {
        return res.status(409).json(new ApiResponse(409, {}, "Username already taken"))
        // throw new ApiError(409, "User with email or username already exists")
    }

    const user = await User.create({
        fullName,
        email,
        password,
        userName
    })

    const createdUser = await User.findById(user._id).select("-password -refreshToken")

    if (!createdUser) {
        return res.status(500).json(new ApiResponse(500, {}, "Something went wrong while registering the user"))
    }

    return res.status(201).json(
        new ApiResponse(200, createdUser, "User registered successfully")
    );
}

const loginUser = async (req, res) => {
    const { userName, password } = req.body;
    if ([password, userName].some((field) => field?.trim() === "")) {
        return res.status(400).json("All fields required");
    }

    const user = await User.findOne({
        $or: [{ userName }, { email: userName }]
    })

    if (!user) {
        return res.status(404).json(new ApiResponse(404, {}, "User does not exist"))
    }

    const isPasswordValid = await user.isPasswordCorrect(password)

    if (!isPasswordValid) {
        return res.status(404).json(new ApiResponse(404, {}, "Invalid user password"))
    }

    const { accessToken, refreshToken } = await generateAccessRefreshToken(user._id);

    const loggedUser = await User.findById(user._id).select("-password -refreshToken")

    const options = {
        httpOnly: true,
        secure: true,
    }

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new ApiResponse(
                200,
                {
                    user: loggedUser, accessToken, refreshToken
                },
                "User logged In Successfully"
            )
        )

}

const refreshAccessToken = async (req, res) => {
    const incomingRefreshToken = req.cookies?.refreshToken || req.body?.refreshToken;

    if (!incomingRefreshToken) {
        return res.status(401).json("unauthorized request")
    }

    try {
        const decodedToken = jwt.verify(
            incomingRefreshToken,
            process.env.REFRESH_TOKEN_SECRET
        )

        const user = await User.findById(decodedToken?._id)

        if (!user) {
            return res.status(401).json("Invalid refresh token")

        }

        if (incomingRefreshToken !== user?.refreshToken) {
            return res.status(401).json("Refresh token is expired or used")


        }
        const options = {
            httpOnly: true,
            secure: true
        }

        const { accessToken, refreshToken } = await generateAccessRefreshToken(user._id)

        return res
            .status(200)
            .cookie("accessToken", accessToken, options)
            .cookie("refreshToken", refreshToken, options)
            .json(
                new ApiResponse(
                    200,
                    { accessToken, refreshToken: refreshToken },
                    "Access token refreshed"
                )
            )
    } catch (error) {
        res.status(401).json(error?.message || "Invalid refresh token")
    }
}


const getCurrentUser = async(req,res) => {
    res.json(new ApiResponse(200, req.user, "getCurrent user fatch"))
}

export { loginUser, registerUser, refreshAccessToken, getCurrentUser }