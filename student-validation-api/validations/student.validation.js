const validateStudent = (req, res, next) => {

  const { name, email, mobile, department } = req.body;

  

  if (!name || name.trim() === "") {

    return res.status(400).json({ success: false, message: "Name is required" });

  }

  if (!email || !email.includes("@")) {

    return res.status(400).json({ success: false, message: "Valid email is required" });

  }

  if (!mobile || mobile.length !== 10) {

    return res.status(400).json({ success: false, message: "Mobile number must be 10 digits" });

  }

  if (!department) {

    return res.status(400).json({ success: false, message: "Department is required" });

  }

  next();

}

module.exports = validateStudent;
