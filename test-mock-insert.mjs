// Direct test of mock database insert functionality
import { mockDb } from "./src/db/mock-db.ts";
import { projects } from "./src/db/schema.ts";

console.log("=== TESTING MOCK DB INSERT ===\n");

console.log("1. Testing project insert...");
try {
  const result = mockDb
    .insert(projects)
    .values({
      name: "Test Project from Script",
      json: JSON.stringify({ version: "5.3.0", objects: [] }),
      width: 800,
      height: 600,
      userId: "test-user-1",
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .returning();

  console.log("✅ Insert successful!");
  console.log("Result:", result);
} catch (err) {
  console.log("❌ Insert failed!");
  console.log("Error:", err.message);
}

console.log("\n2. Testing select to verify insert...");
try {
  const allProjects = mockDb
    .select()
    .from(projects)
    .where({ userId: "test-user-1" })
    .orderBy();

  console.log(`✅ Found ${allProjects.length} projects`);
  allProjects.forEach((p) => {
    console.log(`  - ${p.name} (${p.id})`);
  });
} catch (err) {
  console.log("❌ Select failed!");
  console.log("Error:", err.message);
}

console.log("\n=== TEST COMPLETE ===");
