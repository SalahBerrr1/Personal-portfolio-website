// frontend/lib/utils/parseJsonField.js

export function parseJsonField(field, arrayKey = null) {
  // 1. If field doesn't exist, return empty array
  if (!field) return [];
  
  // 2. If it's already an array, just return it
  if (Array.isArray(field)) return field;
  
  // 3. If it's a string, try to parse it as JSON
  if (typeof field === 'string') {
    try {
      const parsed = JSON.parse(field);
      // Now we have an object or array, so call this function again
      return parseJsonField(parsed, arrayKey);
    } catch {
      return []; // Can't parse the string
    }
  }
  
  // 4. If it's an object with a specific key we're looking for
  // Example: field = { jobs: ["Frontend", "Backend"] } and arrayKey = "jobs"
  if (arrayKey && field[arrayKey] && Array.isArray(field[arrayKey])) {
    return field[arrayKey];
  }
  
  // 5. If it's an object but we're not looking for a specific key
  // Just treat it as an array with one item
  if (typeof field === 'object') {
    return [field];
  }
  
  // 6. If nothing else works, return empty array
  return [];
}