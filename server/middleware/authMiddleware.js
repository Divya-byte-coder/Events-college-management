const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")) {

    token = req.headers.authorization.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const student = await Student.findById(decoded.id).select("-password");

      if (!student) {
        return res.status(401).json({ message: "Student not found" });
      }

      req.student = student._id;
      next();

    } catch (error) {
      return res.status(401).json({ message: "Not authorized" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "No token" });
  }
};

module.exports = protect;
// const jwt = require("jsonwebtoken");

// const protect = (req, res, next) => {
//   let token = req.headers.authorization;

//   if (token && token.startsWith("Bearer")) {
//     try {
//       token = token.split(" ")[1];
//       const decoded = jwt.verify(token, "secretkey123");
//       req.user = decoded;
//       next();
//     } catch (error) {
//       return res.status(401).json({ message: "Not authorized" });
//     }
//   } else {
//     return res.status(401).json({ message: "No token provided" });
//   }
// };

// module.exports = protect;
