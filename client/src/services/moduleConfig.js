/*
  ===========================================================
  IMPORTANT: INDHA FILE-LA THAN UN SCHEMA FIELDS EDIT PANNANUM
  ===========================================================
  Un server/schemas/*.js file-ah open pannu. Andha field names-ah
  EXACT-ah (spelling, capital letters) inga "name" la podu.

  Field options:
    name     : schema field name (exact)
    label    : screen-la kaattum peru
    type     : "text" | "number" | "email" | "date" | "select" | "textarea"
    required : true / false
    options  : (select-kku) ["A", "B"]
    ref      : (ObjectId reference-kku) { module: "department", labelField: "name" }
*/

export const MODULES = {
  student: {
    title: "Students",
    singular: "Student",
    endpoint: "/api/students",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "rollNo", label: "Roll No", type: "text", required: true },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone", type: "text" },
      { name: "department", label: "Department", type: "select", ref: { module: "department", labelField: "name" } },
      { name: "year", label: "Year", type: "number" },
      { name: "dob", label: "Date of Birth", type: "date" },
    ],
  },
  staff: {
    title: "Staff",
    singular: "Staff",
    endpoint: "/api/staff",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "email", label: "Email", type: "email" },
      { name: "phone", label: "Phone", type: "text" },
      { name: "designation", label: "Designation", type: "text" },
      { name: "department", label: "Department", type: "select", ref: { module: "department", labelField: "name" } },
    ],
  },
  parents: {
    title: "Parents",
    singular: "Parent",
    endpoint: "/api/parents",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "phone", label: "Phone", type: "text" },
      { name: "email", label: "Email", type: "email" },
      { name: "occupation", label: "Occupation", type: "text" },
      { name: "address", label: "Address", type: "textarea" },
    ],
  },
  department: {
    title: "Departments",
    singular: "Department",
    endpoint: "/api/department",
    fields: [
      { name: "name", label: "Name", type: "text", required: true },
      { name: "code", label: "Code", type: "text" },
      { name: "hod", label: "Head of Department", type: "text" },
    ],
  },
};

// Backend-oda same permissions (UI-la buttons hide panna mattum).
// Real security backend-la than irukku.
const PERMISSIONS = {
  admin: {
    student: ["read", "create", "update", "delete"],
    staff: ["read", "create", "update", "delete"],
    parents: ["read", "create", "update", "delete"],
    department: ["read", "create", "update", "delete"],
  },
  staff: {
    student: ["read", "create", "update"],
    staff: ["read"],
    parents: ["read", "create", "update"],
    department: ["read"],
  },
};

export function can(role, moduleKey, action) {
  return !!(PERMISSIONS[role] && PERMISSIONS[role][moduleKey] && PERMISSIONS[role][moduleKey].includes(action));
}
