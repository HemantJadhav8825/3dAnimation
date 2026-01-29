module.exports = {
  apps: [
    {
      name: "3d-animation",
      cwd: "/root/3dAnimation",
      script: "npm",
      args: "start",
      env: {
        PORT: 5174,
        NODE_ENV: "production",
      },
    },
  ],
};
