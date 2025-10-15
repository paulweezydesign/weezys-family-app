import api from './api';

// Description: Get all family members
// Endpoint: GET /api/family/members
// Request: {}
// Response: { members: Array<{ id: string, name: string, role: string, dob: string, preferences: { theme: string, accessibility: { highContrast: boolean, largeText: boolean } } }> }
export const getFamilyMembers = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        members: [
          {
            _id: '1',
            name: 'Mom',
            role: 'parent',
            dob: '1980-05-15',
            preferences: {
              theme: 'light',
              accessibility: {
                highContrast: false,
                largeText: false
              }
            }
          },
          {
            _id: '2',
            name: 'Dad',
            role: 'parent',
            dob: '1978-10-22',
            preferences: {
              theme: 'dark',
              accessibility: {
                highContrast: false,
                largeText: false
              }
            }
          },
          {
            _id: '3',
            name: 'Elyse',
            role: 'child',
            dob: '2011-02-10',
            preferences: {
              theme: 'light',
              accessibility: {
                highContrast: false,
                largeText: false
              }
            }
          },
          {
            _id: '4',
            name: 'Jasmine',
            role: 'child',
            dob: '2005-07-18',
            preferences: {
              theme: 'dark',
              accessibility: {
                highContrast: false,
                largeText: false
              }
            }
          },
          {
            _id: '5',
            name: 'Roberto',
            role: 'child',
            dob: '2003-12-05',
            preferences: {
              theme: 'light',
              accessibility: {
                highContrast: true,
                largeText: true
              }
            }
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/family/members');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};

// Description: Update family member preferences
// Endpoint: PUT /api/family/member/:id/preferences
// Request: { theme?: string, accessibility?: { highContrast?: boolean, largeText?: boolean } }
// Response: { success: boolean, member: { id: string, name: string, role: string, dob: string, preferences: { theme: string, accessibility: { highContrast: boolean, largeText: boolean } } } }
export const updateFamilyMemberPreferences = (id: string, data: { 
  theme?: string, 
  accessibility?: { 
    highContrast?: boolean, 
    largeText?: boolean 
  } 
}) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        member: {
          _id: id,
          name: 'Roberto',
          role: 'child',
          dob: '2003-12-05',
          preferences: {
            theme: data.theme || 'light',
            accessibility: {
              highContrast: data.accessibility?.highContrast !== undefined ? data.accessibility.highContrast : true,
              largeText: data.accessibility?.largeText !== undefined ? data.accessibility.largeText : true
            }
          }
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/family/member/${id}/preferences`, data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.error || error.message);
  // }
};