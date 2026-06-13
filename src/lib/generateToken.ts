import jwt from "jsonwebtoken";
function generateToken(userId: string, name: string, email: string) {
  const token = jwt.sign(
    {
      userId,
      name,
      email,
    },
    process.env.JWT_SECRET as string,
    { expiresIn: "1hr" },
  );
  return token;
}
export default generateToken;
