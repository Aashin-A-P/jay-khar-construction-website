export const contactFieldLimits = {
  name: 120,
  phone: 32,
  email: 254,
  project_type: 120,
  budget: 120,
  location: 350,
  subject: 160,
  message: 3000,
} as const;

export const careerFieldLimits = {
  name: 120,
  phone: 32,
  email: 254,
  preferred_area: 120,
  education: 200,
  experience_years: 32,
  address: 350,
  message: 3000,
} as const;

export const maxResumeBytes = 4 * 1024 * 1024;
