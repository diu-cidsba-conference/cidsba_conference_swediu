module.exports = {
  apps: [
    {
      name: "cidsse",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 9003,
      },
    },
  ],
};
