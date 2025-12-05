// Test script to verify mock database functionality
import { testTemplates, testProjects } from "./src/db/test-data.ts";

console.log("=== MOCK DATABASE TEST ===\n");

console.log("📦 Templates loaded:", testTemplates.length);
testTemplates.forEach((template, i) => {
  console.log(
    `  ${i + 1}. ${template.name} (${template.width}x${template.height}) ${
      template.isPro ? "[PRO]" : ""
    }`
  );
  // Verify JSON is valid
  try {
    const json = JSON.parse(template.json);
    console.log(`     ✅ Valid JSON with ${json.objects?.length || 0} objects`);
  } catch (err) {
    console.log(`     ❌ Invalid JSON: ${err.message}`);
  }
});

console.log("\n📁 Projects loaded:", testProjects.length);
testProjects.forEach((project, i) => {
  console.log(
    `  ${i + 1}. ${project.name} (${project.width}x${project.height})`
  );
  // Verify JSON is valid
  try {
    const json = JSON.parse(project.json);
    console.log(`     ✅ Valid JSON with ${json.objects?.length || 0} objects`);
  } catch (err) {
    console.log(`     ❌ Invalid JSON: ${err.message}`);
  }
});

console.log("\n=== TEST COMPLETE ===");
