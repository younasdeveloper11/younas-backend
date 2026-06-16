import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const contactsFile = path.join(__dirname, '../data/contacts.json');

// Create data directory if it doesn't exist
const dataDir = path.join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

export const saveContact = async (contactData) => {
  try {
    let contacts = [];
    
    // Read existing contacts if file exists
    if (fs.existsSync(contactsFile)) {
      const data = fs.readFileSync(contactsFile, 'utf-8');
      contacts = JSON.parse(data);
    }
    
    // Add new contact with timestamp
    const newContact = {
      ...contactData,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    
    contacts.push(newContact);
    
    // Save to file
    fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));
    
    return newContact;
  } catch (error) {
    throw new Error(`Failed to save contact: ${error.message}`);
  }
};

export const getAllContacts = async () => {
  try {
    if (fs.existsSync(contactsFile)) {
      const data = fs.readFileSync(contactsFile, 'utf-8');
      return JSON.parse(data);
    }
    return [];
  } catch (error) {
    throw new Error(`Failed to read contacts: ${error.message}`);
  }
};
