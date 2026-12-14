/** Form field definitions shared by server pages and the client LeadForm. */
export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "url" | "select" | "textarea" | "file";
  required?: boolean;
  options?: string[];
  placeholder?: string;
  span?: 1 | 2;
  accept?: string;
  min?: number;
};

export const baseContactFields: Field[] = [
  { name: "name", label: "Full name / organisation", required: true },
  { name: "phone", label: "Mobile number", type: "tel", required: true, placeholder: "+91" },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "city", label: "City", required: true },
];

