
import { google } from 'googleapis';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  imageUrl?: string;
  available: boolean;
  order: number;
}

// Cache interface to avoid hitting API rate limits
let cachedData: MenuItem[] | null = null;
let lastFetchTime = 0;
const CACHE_TTL = 1000 * 60 * 5; // 5 minutes

export async function getMenuData(): Promise<MenuItem[]> {
  const currentTime = Date.now();

  // Return cached data if valid
  if (cachedData && (currentTime - lastFetchTime < CACHE_TTL)) {
    console.log('Returning cached menu data');
    return cachedData;
  }

  try {
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    
    if (!process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || !privateKey || !process.env.GOOGLE_SHEETS_ID) {
      throw new Error('Missing Google Sheets credentials in environment variables.');
    }

    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });
    
    // Assume Sheet1 with columns: id, name, description, price, category, image_url, available, order
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: 'Sheet1!A2:H', // Skip header row
    });

    const rows = response.data.values;

    if (!rows || rows.length === 0) {
      console.warn('No data found in Google Sheet.');
      return [];
    }

    // Map rows to objects
    const menuItems = rows.map((row) => {
      let imageUrl = row[5];
      
      // Transform Google Drive "View" URLs to Direct Image URLs
      if (imageUrl && imageUrl.includes('drive.google.com') && imageUrl.includes('/view')) {
        const idMatch = imageUrl.match(/\/d\/(.*?)\/view/);
        if (idMatch && idMatch[1]) {
          imageUrl = `https://drive.google.com/uc?export=view&id=${idMatch[1]}`;
        }
      }

      return {
        id: row[0],
        name: row[1],
        description: row[2],
        price: row[3],
        category: row[4],
        imageUrl: imageUrl, 
        available: row[6] === 'TRUE',
        order: parseInt(row[7] || '0', 10),
      };
    });

    // Filter only available items and sort by order
    const validItems = menuItems
      .filter(item => item.available)
      .sort((a, b) => a.order - b.order);

    // Update cache
    cachedData = validItems;
    lastFetchTime = currentTime;
    console.log('Fetched fresh menu data from Google Sheets');

    return validItems;

  } catch (error: any) {
    if (error.code === 404 || error.code === 403) {
      console.error(`Google Sheets Error ${error.code}: The sheet was not found or permissions are missing.`);
      console.error('Make sure the "GOOGLE_SHEETS_ID" is correct and the Service Account email is added as a Viewer/Editor in the Google Sheet sharing settings.');
    } else {
      console.error('Error fetching data from Google Sheets:', error);
    }
    // If error and we have stale cache, potentially return it or just empty
    return cachedData || [];
  }
}
