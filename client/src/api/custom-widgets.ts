import api from './api';

// Description: Get user's custom widgets
// Endpoint: GET /api/widgets/custom
// Request: {}
// Response: { widgets: Array<{ id: string, name: string, html: string, css: string, js: string }> }
export const getCustomWidgets = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        widgets: [
          {
            _id: '1',
            name: 'Weather Widget',
            html: '<div class="weather-widget"><h3>Weather</h3><p>Current temperature: <span id="temp">75°F</span></p><p>Condition: <span id="condition">Sunny</span></p></div>',
            css: '.weather-widget { padding: 1rem; background-color: #e0f7fa; border-radius: 0.5rem; } .weather-widget h3 { margin-top: 0; color: #0277bd; }',
            js: 'document.getElementById("temp").textContent = "78°F"; document.getElementById("condition").textContent = "Partly Cloudy";'
          },
          {
            _id: '2',
            name: 'Countdown Timer',
            html: '<div class="countdown"><h3>Family Vacation</h3><p><span id="days">15</span> days remaining</p></div>',
            css: '.countdown { padding: 1rem; background-color: #fff8e1; border-radius: 0.5rem; } .countdown h3 { margin-top: 0; color: #ff8f00; } #days { font-size: 1.5rem; font-weight: bold; }',
            js: 'const vacation = new Date("2023-08-01"); const today = new Date(); const diff = Math.floor((vacation - today) / (1000 * 60 * 60 * 24)); document.getElementById("days").textContent = diff;'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/widgets/custom');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Create a new custom widget
// Endpoint: POST /api/widgets/custom
// Request: { name: string, html: string, css: string, js: string }
// Response: { success: boolean, widget: { id: string, name: string, html: string, css: string, js: string } }
export const createCustomWidget = (data: { name: string, html: string, css: string, js: string }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        widget: {
          _id: Math.random().toString(36).substr(2, 9),
          ...data
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/widgets/custom', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Update a custom widget
// Endpoint: PUT /api/widgets/custom/:id
// Request: { name?: string, html?: string, css?: string, js?: string }
// Response: { success: boolean, widget: { id: string, name: string, html: string, css: string, js: string } }
export const updateCustomWidget = (id: string, data: { name?: string, html?: string, css?: string, js?: string }) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        widget: {
          _id: id,
          name: data.name || 'Widget Name',
          html: data.html || '<div>Widget HTML</div>',
          css: data.css || '.widget { color: blue; }',
          js: data.js || 'console.log("Widget loaded");'
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/widgets/custom/${id}`, data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Delete a custom widget
// Endpoint: DELETE /api/widgets/custom/:id
// Request: {}
// Response: { success: boolean }
export const deleteCustomWidget = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.delete(`/api/widgets/custom/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};