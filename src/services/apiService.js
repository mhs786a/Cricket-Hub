// API Service for fetching external data

/**
 * Fetch weather data from API
 * Using JSONPlaceholder as example - replace with actual weather API
 */
export const fetchWeatherData = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }
    const data = await response.json();
    
    // Mock weather data
    return {
      temp: 28,
      condition: 'Sunny',
      location: 'Mumbai',
      humidity: 65
    };
  } catch (error) {
    console.error('Error fetching weather:', error);
    return null;
  }
};

/**
 * Fetch cricket news from API
 * You can integrate with NewsAPI or other cricket news APIs
 */
export const fetchCricketNews = async () => {
  try {
    // Example: Replace with actual news API
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
    if (!response.ok) {
      throw new Error('Failed to fetch news');
    }
    const data = await response.json();
    
    // Transform data to match our format
    return data.map(item => ({
      id: item.id,
      title: item.title,
      description: item.body.substring(0, 100) + '...',
      date: new Date().toISOString().split('T')[0]
    }));
  } catch (error) {
    console.error('Error fetching news:', error);
    return [];
  }
};

/**
 * Fetch live scores (placeholder)
 */
export const fetchLiveScores = async () => {
  try {
    // Implement actual cricket API here
    return {
      match: 'India vs Australia',
      status: 'Live',
      score: 'IND: 287/5 (48.2 overs)'
    };
  } catch (error) {
    console.error('Error fetching live scores:', error);
    return null;
  }
};

/**
 * Generic API call function
 */
export const makeAPICall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(endpoint, {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      body: options.body ? JSON.stringify(options.body) : null
    });

    if (!response.ok) {
      throw new Error(`API call failed: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};