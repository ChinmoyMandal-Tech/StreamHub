import jwt from 'jsonwebtoken'
import { User } from '../models/User.model.js'

export const verifyJWT = async (req, _, next) => {
    try {
        const token = req.cookies?.accessToken || req.header('x-auth-token');
        
        if (!token) {
            throw new ApiError(401, "Unauthorized request")
        }

        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

        const user = await User.findById(decodedToken?._id).select("-password -refreshToken")

        if (!user) {

            console.error("User not exist")
        }

        req.user = user;
        next()
    } catch (error) {
        console.error("error in authenticaton")
    }

}