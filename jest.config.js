export default {
  testEnvironment: 'jsdom',
  transform: { '^.+\\.[jt]sx?$': 'babel-jest' },
  moduleNameMapper: { '\\.(css|less|scss|sass)$': '<rootDir>/mocks/styleMock.js' },
  setupFilesAfterEnv: [],
};
