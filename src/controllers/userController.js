
export const getUserProfile = async (req, res) => {
  try {

    const user = req.user;

    res.json({
      status: "success",
      profile: {
        uid: user.uid,
        email: user.email || "No email provided",
        name: user.name || "No name provided",
        phone: user.phone || "No phone provided",
      },
    });
  } catch (error) {
    console.error(" Error in getUserProfile:", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};
