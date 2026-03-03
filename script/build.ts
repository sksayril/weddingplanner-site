import { build as viteBuild } from "vite";
import { rm } from "fs/promises";

async function buildClient() {
  await rm("dist", { recursive: true, force: true });

  console.log("Building client with Vite...");
  await viteBuild();
  console.log("Build complete! Output in dist/ directory with index.html");
}

buildClient().catch((err) => {
  console.error(err);
  process.exit(1);
});
