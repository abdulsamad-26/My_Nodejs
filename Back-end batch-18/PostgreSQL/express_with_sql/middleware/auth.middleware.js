import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
//   const authorization = req.get("authorization");
//   const match = authorization && authorization.match(/^Bearer\s+(\S+)$/i);
const authorization = req.get("authorization");

const match = authorization && authorization.split(" ")[1];

  if (!match) {
    return res.status(401).json({
      success: false,
      message: "Authentication token required"
    });
  }

  try {
    const user = jwt.verify(match, process.env.JWT_SECRET);

    if (typeof user === "string" || !user.id) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token"
      });
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired authentication token"
      });
    }

    return next(error);
  }
};


// {
//   "product_number" : "01",
//   "name" : "Jacket",
//   "description" : "i have purchased this products just to feel comfortable in winter season",
//   "price" : 15000.45
// }


// {
//   "name" : "Abdullah",
//   "email" : "abdullahkhalid@gmail.com",
//   "password" : "12345678"
// }


//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwiZW1haWwiOiJhYmR1bGxhaGtoYWxpZEBnbWFpbC5jb20iLCJpYXQiOjE3OTY1NjU0MzYsImV4cCI6MTc5NjY1MTgzNn0.uQq01BpdKOqrZljE6lS5KWwr6g1RCdqQ9QXMWlYzzXE

//eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwiZW1haWwiOiJhYmR1bGxhaGtoYWxpZEBnbWFpbC5jb20iLCJpYXQiOjE3OTY1NjU0OTksImV4cCI6MTc5NjY1MTg5OX0.c5bAtnIy3nVnu2qC5hMsKcM-OrDH0S2B_ksZr2fsAYQ