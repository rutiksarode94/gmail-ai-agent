const { google } = require("googleapis");
const fs = require("fs");

const credentials = require("../credentials.json");
const token = require("../token.json");

const { client_secret, client_id, redirect_uris } = credentials.installed;

const oAuth2Client = new google.auth.OAuth2(
  client_id,
  client_secret,
  redirect_uris[0]
);

oAuth2Client.setCredentials(token);

const gmail = google.gmail({
  version: "v1",
  auth: oAuth2Client
});

module.exports = gmail;