const gmail = require("../config/gmailAuth");

async function getLoggedInUserName() {
  try {
    const profile = await gmail.users.getProfile({ userId: "me" });
    const emailAddress = profile.data.emailAddress;

    // Extract name from email prefix and clean numbers
    const namePart = emailAddress.split("@")[0];  // rutik00sarode
    const name = namePart
      .replace(/[0-9]/g, "")         // remove numbers → rutiksarode
      .split(/[._-]/)                // split by . _ -
      .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize
      .join(" ");                    // join with space

    console.log("👤 Logged in as:", name);
    return name;

  } catch (err) {
    console.error("Error fetching user profile:", err.message);
    return process.env.YOUR_NAME || "Your Name";
  }
}

module.exports = getLoggedInUserName;