const validateToken = () => {
  return new Promise((resolve, reject) => {
    // ✅ Simulate token validation for now
    const isTokenValid = true;

    if (isTokenValid) {
      resolve({ userId: '123' });
    } else {
      reject(new Error("Unauthorized"));
    }
  });
};

export const authHandler = (request, reply, done) => {
  console.log("Checking auth....");

  validateToken()
    .then((user) => {
        request.userId = user.userId;
      done(); // ✅ allow request
    })
    .catch((error) => {
      reply.code(401).send({ message: error.message }); // ✅ block request
    });
};
