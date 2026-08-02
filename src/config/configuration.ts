export default () => ({
  port: parseInt(process.env.PORT || '3000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI,
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  },
  app: {
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',
    shortCodeLength: parseInt(process.env.SHORT_CODE_LENGTH || '6', 10),
  },
});