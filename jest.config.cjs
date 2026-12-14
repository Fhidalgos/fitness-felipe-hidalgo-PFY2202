module.exports = {
  testEnvironment: 'jsdom',

  setupFilesAfterEnv: [
    '<rootDir>/src/test/setupTests.js',
  ],

  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },

  moduleNameMapper: {
    '^react-router$': '<rootDir>/src/test/reactRouterMock.jsx',
  },

  testMatch: [
    '**/src/**/*.test.js',
    '**/src/**/*.test.jsx',
  ],

  collectCoverageFrom: [
    'src/components/**/*.{js,jsx}',
    'src/pages/**/*.{js,jsx}',
    'src/services/**/*.{js,jsx}',
    'src/routes/**/*.{js,jsx}',
    '!src/**/*.test.{js,jsx}',
  ],

  coverageReporters: [
    'text',
    'html',
    'lcov',
  ],
}
