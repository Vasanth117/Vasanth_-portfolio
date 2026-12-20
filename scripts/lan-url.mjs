import os from "node:os";

const port = process.env.PORT || "3010";
const ips = [];

for (const addrs of Object.values(os.networkInterfaces())) {
  for (const addr of addrs ?? []) {
    const ipv4 = addr.family === "IPv4" || addr.family === 4;
    if (ipv4 && !addr.internal && !addr.address.startsWith("169.254.")) {
      ips.push(addr.address);
    }
  }
}

console.log("");
console.log(`  Local    http://localhost:${port}`);
for (const ip of ips) {
  console.log(`  Network  http://${ip}:${port}`);
}
if (!ips.length) {
  console.log("  Network  no LAN IPv4 address found");
}
console.log("");
