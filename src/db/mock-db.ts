// Mock database implementation for when real DB connection fails
import { testTemplates, testProjects, testUser } from "./test-data";
import { projects, subscriptions } from "./schema";

// In-memory storage with global persistence for development
const globalForMockDb = global as unknown as {
  mockProjects: typeof testProjects;
  mockTemplates: typeof testTemplates;
  mockSubscriptions: any[];
};

let mockProjects = globalForMockDb.mockProjects || [...testProjects];
let mockTemplates = globalForMockDb.mockTemplates || [...testTemplates];
let mockSubscriptions = globalForMockDb.mockSubscriptions || [];

if (process.env.NODE_ENV !== "production") {
  globalForMockDb.mockProjects = mockProjects;
  globalForMockDb.mockTemplates = mockTemplates;
  globalForMockDb.mockSubscriptions = mockSubscriptions;
}

// Helper to clone data to avoid mutations
const clone = <T>(data: T): T => JSON.parse(JSON.stringify(data));

// Helper to determine table type
const getTableType = (table: any): string => {
  // Direct reference check (most reliable)
  if (table === projects) {
    return "projects";
  }
  if (table === subscriptions) {
    return "subscriptions";
  }

  // Check table name property
  if (table?._?.name === "project" || table?._?.name === "projects") {
    return "projects";
  }
  if (table?._?.name === "subscription" || table?._?.name === "subscriptions") {
    return "subscriptions";
  }

  // Check column names as fallback (projects table has these columns)
  if (
    table?.id ||
    table?.name ||
    table?.json ||
    table?.width ||
    table?.height
  ) {
    const hasProjectColumns =
      "name" in table && "json" in table && "width" in table;
    if (hasProjectColumns) return "projects";
  }

  // Check for subscription columns
  if (table?.subscriptionId || table?.customerId) {
    return "subscriptions";
  }

  return "unknown";
};

// Mock database implementation that mimics Drizzle ORM API
export const mockDb = {
  select: () => ({
    from: (table: any) => {
      const tableType = getTableType(table);

      return {
        where: (condition: any) => {
          let filteredData: any[] = [];

          if (tableType === "projects") {
            const allData = [...mockTemplates, ...mockProjects];

            // Helper to recursively find values in condition object
            const findValue = (cond: any, key: string): any => {
              if (!cond || typeof cond !== "object") return undefined;

              // Check direct match
              if (cond.column?.name === key && cond.value !== undefined) {
                return cond.value;
              }

              // Check queryChunks (Drizzle internal structure)
              if (Array.isArray(cond.queryChunks)) {
                for (const chunk of cond.queryChunks) {
                  const val = findValue(chunk, key);
                  if (val !== undefined) return val;
                }
              }

              // Check left/right (AND/OR)
              const leftVal = cond.left ? findValue(cond.left, key) : undefined;
              if (leftVal !== undefined) return leftVal;

              const rightVal = cond.right
                ? findValue(cond.right, key)
                : undefined;
              if (rightVal !== undefined) return rightVal;

              // Check nested value
              if (cond.value && typeof cond.value === "object") {
                const val = findValue(cond.value, key);
                if (val !== undefined) return val;
              }

              return undefined;
            };

            // Helper to safely stringify with circular ref handling
            const safeStringify = (obj: any) => {
              const cache = new Set();
              return JSON.stringify(obj, (key, value) => {
                if (typeof value === "object" && value !== null) {
                  if (cache.has(value)) return "[Circular]";
                  cache.add(value);
                }
                return value;
              });
            };

            // Try to find ID using regex on stringified condition
            let id = findValue(condition, "id");

            if (!id) {
              try {
                const conditionStr = safeStringify(condition);
                // Look for UUID pattern
                const uuidMatch = conditionStr.match(
                  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i
                );
                if (uuidMatch) {
                  id = uuidMatch[0];
                  console.log(`🔍 Found UUID in condition string: ${id}`);
                }
              } catch (e) {
                console.log("⚠️ Failed to stringify condition for ID search");
              }
            }

            const userId = findValue(condition, "userId");
            const isTemplate = findValue(condition, "isTemplate");

            console.log(
              `🔍 Mock DB Query - Projects table. Extracted: id=${id}, userId=${userId}, isTemplate=${isTemplate}`
            );

            if (id) {
              filteredData = allData.filter((p) => p.id === id);
              console.log(`✅ Returning project with ID: ${id}`);
            } else if (isTemplate === true) {
              filteredData = mockTemplates;
              console.log(`✅ Returning ${filteredData.length} templates`);
            } else if (userId) {
              filteredData = mockProjects.filter((p) => p.userId === userId);
              console.log(`✅ Returning ${filteredData.length} user projects`);
            } else {
              filteredData = allData;
              console.log(
                `✅ Returning all ${filteredData.length} projects (no filter matched)`
              );
            }
          } else if (tableType === "subscriptions") {
            // Handle subscriptions similarly
            if (
              condition?.value === "test-user-1" &&
              condition?.column?.name === "userId"
            ) {
              filteredData = mockSubscriptions.filter(
                (s) => s.userId === "test-user-1"
              );
            } else {
              filteredData = mockSubscriptions;
            }
          }

          // Create a result that acts as both an array and has chaining methods
          const result = clone(filteredData) as any;

          // Add chaining methods
          result.limit = (n: number) => ({
            offset: (skip: number) => ({
              orderBy: (...args: any[]) => {
                const paginatedResult = clone(
                  filteredData.slice(skip, skip + n)
                );
                console.log(
                  `📄 Paginated result: ${paginatedResult.length} items (offset: ${skip}, limit: ${n})`
                );
                return paginatedResult;
              },
            }),
          });

          result.orderBy = (...args: any[]) => {
            console.log(
              `📊 Returning ${filteredData.length} items with ordering`
            );
            return clone(filteredData);
          };

          return result;
        },
        limit: (n: number) => ({
          offset: (skip: number) => ({
            orderBy: (...args: any[]) => {
              if (tableType === "projects") {
                const allData = [...mockTemplates, ...mockProjects];
                return clone(allData.slice(skip, skip + n));
              } else if (tableType === "subscriptions") {
                return clone(mockSubscriptions.slice(skip, skip + n));
              }
              return [];
            },
          }),
        }),
        orderBy: (...args: any[]) => {
          if (tableType === "projects") {
            const allData = [...mockTemplates, ...mockProjects];
            return clone(allData);
          } else if (tableType === "subscriptions") {
            return clone(mockSubscriptions);
          }
          return [];
        },
      };
    },
  }),

  insert: (table: any) => ({
    values: (values: any) => ({
      returning: () => {
        const tableType = getTableType(table);
        console.log(`📝 INSERT into table type: ${tableType}`);

        if (tableType === "projects") {
          const newProject = {
            id: crypto.randomUUID(),
            ...values,
            createdAt: values.createdAt || new Date(),
            updatedAt: values.updatedAt || new Date(),
            thumbnailUrl: values.thumbnailUrl || null,
            isTemplate: values.isTemplate || false,
            isPro: values.isPro || false,
          };

          if (newProject.isTemplate) {
            mockTemplates.push(newProject);
          } else {
            mockProjects.push(newProject);
          }

          console.log(
            `✅ Created new ${
              newProject.isTemplate ? "template" : "project"
            }: ${newProject.name} (ID: ${newProject.id})`
          );
          return [clone(newProject)];
        } else if (tableType === "subscriptions") {
          const newSubscription = {
            id: crypto.randomUUID(),
            ...values,
            createdAt: values.createdAt || new Date(),
            updatedAt: values.updatedAt || new Date(),
          };

          mockSubscriptions.push(newSubscription);
          console.log(
            `✅ Created new subscription for user: ${newSubscription.userId}`
          );
          return [clone(newSubscription)];
        }

        console.log(`⚠️ INSERT failed - unknown table type: ${tableType}`);
        console.log(`Table object:`, table);
        return [];
      },
    }),
  }),

  update: (table: any) => ({
    set: (values: any) => ({
      where: (condition: any) => ({
        returning: () => {
          const tableType = getTableType(table);

          if (tableType === "projects") {
            // Extract ID from condition safely
            let id = null;
            if (condition?.column?.name === "id") {
              id = condition?.value;
            } else if (condition?.left?.column?.name === "id") {
              id = condition?.left?.value;
            } else if (condition?.right?.column?.name === "id") {
              id = condition?.right?.value;
            }

            if (id) {
              // Check templates first
              let project = mockTemplates.find((p) => p.id === id);
              let isTemplate = true;

              // If not in templates, check projects
              if (!project) {
                project = mockProjects.find((p) => p.id === id);
                isTemplate = false;
              }

              if (project) {
                Object.assign(project, values, { updatedAt: new Date() });
                console.log(
                  `✅ Updated ${isTemplate ? "template" : "project"}: ${
                    project.name
                  }`
                );
                return [clone(project)];
              }
            }
          } else if (tableType === "subscriptions") {
            // Extract ID from condition safely
            let id = null;
            if (
              condition?.column?.name === "id" ||
              condition?.column?.name === "subscriptionId"
            ) {
              id = condition?.value;
            }

            if (id) {
              const subscription = mockSubscriptions.find(
                (s) => s.id === id || s.subscriptionId === id
              );

              if (subscription) {
                Object.assign(subscription, values, { updatedAt: new Date() });
                console.log(`✅ Updated subscription: ${subscription.id}`);
                return [clone(subscription)];
              }
            }
          }

          console.log(`⚠️ Update failed - no matching record found`);
          return [];
        },
      }),
    }),
  }),

  delete: (table: any) => ({
    where: (condition: any) => ({
      returning: () => {
        const tableType = getTableType(table);

        if (tableType === "projects") {
          // Extract ID from condition safely
          let id = null;
          if (condition?.column?.name === "id") {
            id = condition?.value;
          } else if (condition?.left?.column?.name === "id") {
            id = condition?.left?.value;
          } else if (condition?.right?.column?.name === "id") {
            id = condition?.right?.value;
          }

          if (id) {
            const templateIndex = mockTemplates.findIndex((p) => p.id === id);
            if (templateIndex !== -1) {
              const deleted = mockTemplates.splice(templateIndex, 1);
              console.log(`🗑️ Deleted template: ${deleted[0].name}`);
              return deleted;
            }

            const projectIndex = mockProjects.findIndex((p) => p.id === id);
            if (projectIndex !== -1) {
              const deleted = mockProjects.splice(projectIndex, 1);
              console.log(`🗑️ Deleted project: ${deleted[0].name}`);
              return deleted;
            }
          }
        } else if (tableType === "subscriptions") {
          // Extract ID from condition safely
          let id = null;
          if (
            condition?.column?.name === "id" ||
            condition?.column?.name === "subscriptionId"
          ) {
            id = condition?.value;
          }

          if (id) {
            const subscriptionIndex = mockSubscriptions.findIndex(
              (s) => s.id === id
            );

            if (subscriptionIndex !== -1) {
              const deleted = mockSubscriptions.splice(subscriptionIndex, 1);
              console.log(`🗑️ Deleted subscription: ${deleted[0].id}`);
              return deleted;
            }
          }
        }

        console.log(`⚠️ Delete failed - no matching record found`);
        return [];
      },
    }),
  }),
};

console.log("⚠️  Using mock database with test data (DB connection failed)");
console.log(
  `📦 Loaded ${mockTemplates.length} templates and ${mockProjects.length} projects`
);
