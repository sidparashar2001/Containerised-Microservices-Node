const express = require('express');
const Router = express.Router();

const { BookingController } = require("../../controllers")

Router.post("/", BookingController.createBooking);

Router.post("/payments", BookingController.makePayment);

module.exports = Router;