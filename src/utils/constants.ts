export const departments = [
  'Water Supply',
  'Electricity',
  'Roads & Infrastructure',
  'Waste Management',
  'Street Lighting',
  'Drainage & Sewerage',
  'Parks & Gardens',
  'Public Transport',
  'Traffic Management',
  'Building Permissions',
  'Health & Sanitation',
  'Education',
  'Others'
];

export const validateMobileNumber = (mobile: string): boolean => {
  const mobileRegex = /^[6-9]\d{9}$/;
  return mobileRegex.test(mobile);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};