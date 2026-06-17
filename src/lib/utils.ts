import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { format } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const safeRender = (val: any, template?: any) => {
  if (val === null || val === undefined || val === "") return "";
  
  if (template) return template;

  if (typeof val === "object") {
    // If it's a date or timestamp-like object, try to format it
    if (val.seconds && typeof val.seconds === 'number') {
      return new Date(val.seconds * 1000).toLocaleDateString();
    }
    try {
      return JSON.stringify(val); 
    } catch (e) {
      return "[Object]";
    }
  }
  return String(val);
};

/**
 * Safely formats a date string or timestamp.
 * Returns fallback if date is invalid or non-date string like "To be announced".
 */
export const safeDateFormat = (dateVal: any, formatStr: string = 'dd MMM yyyy', fallback: string = 'TBA') => {
  if (!dateVal) return fallback;
  
  try {
    let dateObj: Date;
    
    if (typeof dateVal === 'object' && dateVal.seconds) {
      dateObj = new Date(dateVal.seconds * 1000);
    } else if (typeof dateVal === 'number') {
      dateObj = new Date(dateVal);
    } else {
      // It's a string. Try to parse it.
      dateObj = new Date(dateVal);
    }

    // Check if valid
    if (isNaN(dateObj.getTime())) {
      // It's a non-date string (like "To be announced") or invalid date
      return typeof dateVal === 'string' ? dateVal : fallback;
    }

    return format(dateObj, formatStr);
  } catch (err) {
    return typeof dateVal === 'string' ? dateVal : fallback;
  }
};

/**
 * Recursively merges two objects.
 * Values from source will overwrite values in target.
 */
export function deepMerge(target: any, source: any): any {
  // If either is not an object, return the source (primitive)
  if (typeof target !== 'object' || target === null || typeof source !== 'object' || source === null) {
    return source;
  }

  const result = { ...target };

  Object.keys(source).forEach(key => {
    const targetValue = target[key];
    const sourceValue = source[key];

    if (Array.isArray(sourceValue)) {
      // For arrays, we usually want to replace them entirely in this context
      // (e.g. replacing a list of dates or seats)
      result[key] = sourceValue;
    } else if (typeof sourceValue === 'object' && sourceValue !== null) {
      // If it's an object, merge recursively
      result[key] = deepMerge(targetValue || {}, sourceValue);
    } else {
      // Primitive value
      result[key] = sourceValue;
    }
  });

  return result;
}
export function sanitizeFirestoreData(obj: any): any {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(sanitizeFirestoreData);
  }

  const sanitized: any = {};
  for (const key in obj) {
    if (obj[key] !== undefined) {
      sanitized[key] = sanitizeFirestoreData(obj[key]);
    }
  }
  return sanitized;
}

