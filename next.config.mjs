export default {
  serverExternalPackages: ["melipayamak"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "tripgood.s3.ir-thr-at1.arvanstorage.ir", port: "", pathname: "/**" },
      { protocol: "https", hostname: "s3.ir-thr-at1.arvanstorage.ir", port: "", pathname: "/tripgood/**" },
    ],
  },
};
