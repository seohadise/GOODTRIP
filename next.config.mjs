const storageHost = (process.env.NEXT_PUBLIC_AWS_ENDPOINT || "")
  .trim()
  .replace(/^https?:\/\//, "")
  .replace(/\/.*$/, "");

export default {
  serverExternalPackages: ["melipayamak"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "tripgood.s3.ir-thr-at1.arvanstorage.ir", port: "", pathname: "/**" },
      { protocol: "https", hostname: "s3.ir-thr-at1.arvanstorage.ir", port: "", pathname: "/**" },
      // Any ArvanCloud storage region/bucket, so a changed endpoint or bucket
      // name doesn't make next/image throw "hostname is not configured".
      { protocol: "https", hostname: "**.arvanstorage.ir", port: "", pathname: "/**" },
      { protocol: "https", hostname: "**.arvanstorage.com", port: "", pathname: "/**" },
      ...(storageHost ? [{ protocol: "https", hostname: storageHost, port: "", pathname: "/**" }] : []),
    ],
  },
};
