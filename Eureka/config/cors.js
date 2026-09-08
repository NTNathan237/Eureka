const corsOptions = {
  allowedHeaders: ["Content-Type", "Authorization"],
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  preflightContinue: false,
  optionsSuccessStatus: 204,
};

module.exports = corsOptions