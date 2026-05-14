const fs = require("fs");
const readline = require("readline");
const { google } = require("googleapis");
const credentials = require("./credentials.json");

const { client_secret, client_id, redirect_uris } = credentials.installed;

// In credentials.json OR directly in code, override redirect:
const oAuth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  "urn:ietf:wg:oauth:2.0:oob"  // ← shows code on screen directly
);

const authUrl = oAuth2Client.generateAuthUrl({
  access_type: "offline",
  scope: ["https://www.googleapis.com/auth/gmail.modify"],
});

console.log("Authorize this app by visiting this url:", authUrl);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter the code from that page: ", (code) => {
  oAuth2Client.getToken(code, (err, token) => {
    if (err) return console.error("Error retrieving token", err);

    oAuth2Client.setCredentials(token);
    fs.writeFileSync("token.json", JSON.stringify(token));
    console.log("Token stored to token.json");
    rl.close();
  });
});